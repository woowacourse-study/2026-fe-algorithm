"""Read a public problem page without installing packages."""

import argparse
import json
import re
import subprocess
import unicodedata
from html.parser import HTMLParser
from urllib.parse import urlsplit


NUMBER_URLS = {
    "pgs": "https://school.programmers.co.kr/learn/courses/30/lessons/{number}",
    "boj": "https://acmicpc.net/problem/{number}",
}
SECTION_IDS = {
    "problem_title": "title",
    "problem_description": "statement",
    "problem_input": "input",
    "problem_output": "output",
    "problem_limit": "limits",
}
LINE_BREAKS = {"br", "h5", "h6", "li", "p", "pre", "tr"}


def problem_reference(url):
    address = urlsplit(url)
    if address.scheme not in {"http", "https"} or address.netloc != address.hostname:
        raise ValueError("문제 페이지의 HTTP 또는 HTTPS 주소를 입력해 주세요.")

    if address.hostname in {"school.programmers.co.kr", "programmers.co.kr"}:
        match = re.fullmatch(r"/learn/courses/([1-9][0-9]*)/lessons/([1-9][0-9]*)/?", address.path)
        if match:
            course_id, problem_id = match.groups()
            return {
                "platform": "programmers",
                "id": problem_id,
                "key": f"pgs-{problem_id}",
                "url": f"https://school.programmers.co.kr/learn/courses/{course_id}/lessons/{problem_id}",
            }

    if address.hostname in {"acmicpc.net", "www.acmicpc.net"}:
        match = re.fullmatch(r"/problem/([1-9][0-9]*)/?", address.path)
        if match:
            problem_id = match[1]
            return {
                "platform": "baekjoon",
                "id": problem_id,
                "key": f"boj-{problem_id}",
                "url": f"https://acmicpc.net/problem/{problem_id}",
            }

    raise ValueError("프로그래머스 또는 백준의 개별 문제 주소를 입력해 주세요.")


def problem_folder(key, title):
    normalized = unicodedata.normalize("NFKC", title).lower()
    slug = re.sub(r"[\W_]+", "-", normalized.replace("+", "-plus-")).strip("-")
    if not slug:
        slug = "-".join(
            unicodedata.name(char, f"u{ord(char):04x}").lower().replace(" ", "-")
            for char in normalized
            if not char.isspace()
        )

    # Keep the entire folder name within common filesystem limits.
    prefix = f"{key}-"
    title_limit = max(0, 255 - len(prefix))
    slug = slug.encode("utf-8")[:title_limit].decode("utf-8", errors="ignore").rstrip("-")
    if not slug:
        raise ValueError("문제 제목으로 폴더 이름을 만들 수 없습니다.")
    return prefix + slug


class ProblemPage(HTMLParser):
    def __init__(self, platform, problem_id):
        super().__init__()
        self.platform = platform
        self.problem_id = problem_id
        self.sections = {}
        self.section = None

    def handle_starttag(self, tag, attributes):
        if self.section is not None:
            if tag == self.container:
                self.depth += 1
            if tag == "br":
                self.parts.append("\n")
            return

        attrs = dict(attributes)
        if self.platform == "programmers":
            title = attrs.get("data-lesson-title")
            if title and attrs.get("data-lesson-id") == self.problem_id:
                self.sections["title"] = title.strip()
            if tag == "div" and "guide-section-description" in (attrs.get("class") or "").split():
                self.start_section("statement", tag)
        else:
            element_id = attrs.get("id") or ""
            if element_id in SECTION_IDS:
                self.start_section(SECTION_IDS[element_id], tag)
            elif tag == "pre" and re.fullmatch(r"sample-(input|output)-[0-9]+", element_id):
                self.start_section(element_id, tag)

    def start_section(self, section, container):
        self.section = section
        self.container = container
        self.depth = 1
        self.parts = []

    def handle_data(self, data):
        if self.section is not None:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if self.section is None:
            return
        if tag in LINE_BREAKS:
            self.parts.append("\n")
        if tag in {"td", "th"}:
            self.parts.append("\t")
        if tag == self.container:
            self.depth -= 1
            if self.depth == 0:
                self.sections[self.section] = "".join(self.parts).strip()
                self.section = None


def read_problem(reference, *, metadata_only=False):
    result = subprocess.run(
        ["curl", "-q", "--fail", "--silent", "--show-error", "--max-time", "15",
         "--max-filesize", "2000000", "--proto", "=https", reference["url"]],
        capture_output=True,
        check=True,
        encoding="utf-8",
    )
    page = ProblemPage(reference["platform"], reference["id"])
    page.feed(result.stdout)
    page.close()
    if metadata_only and page.sections.get("title"):
        return {"title": page.sections["title"]}
    if not all(page.sections.get(key) for key in ("title", "statement")):
        raise ValueError("페이지에서 문제 제목과 설명을 확인하지 못했습니다.")
    return page.sections


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", help="문제 주소, 프로그래머스 번호 또는 플랫폼 약어(pgs, boj)")
    parser.add_argument("number", nargs="?", help="플랫폼 약어와 함께 입력할 공식 문제 번호")
    parser.add_argument("--title", help="이미 확인한 공식 제목으로 조회 없이 폴더 이름 계산")
    parser.add_argument("--metadata", action="store_true", help="문제 본문과 예제를 출력하지 않음")
    args = parser.parse_args()
    url = args.source
    platform, number = args.source.lower(), args.number
    if number is None and re.fullmatch(r"[1-9][0-9]*", args.source):
        platform, number = "pgs", args.source
    if number is not None:
        template = NUMBER_URLS.get(platform)
        if template is None or not re.fullmatch(r"[1-9][0-9]*", number):
            parser.error("문제 주소 또는 플랫폼 약어(pgs, boj)와 문제 번호를 입력해 주세요.")
        url = template.format(number=number)

    try:
        reference = problem_reference(url)
    except ValueError as error:
        parser.error(str(error))

    if args.title is not None:
        problem = {**reference, "title": args.title.strip()}
    else:
        try:
            problem = {**reference, **read_problem(reference, metadata_only=args.metadata)}
        except (OSError, ValueError, subprocess.CalledProcessError) as error:
            message = getattr(error, "stderr", None) or str(error)
            print(json.dumps({**reference, "error": message.strip()}, ensure_ascii=False))
            return 1

    try:
        problem["folder"] = problem_folder(problem["key"], problem["title"])
    except ValueError as error:
        parser.error(str(error))

    print(json.dumps(problem, ensure_ascii=False, separators=(",", ":")))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
