# 2026 프론트엔드 알고리즘 스터디

## 스터디 목적

JavaScript로 알고리즘 문제를 풀며 코딩 테스트를 준비합니다. 풀이 노트에 막혔던 부분과 풀이 방법을 고른 이유를 기록하고, PR에서 서로의 코드와 노트를 읽고 질문합니다.

## 스터디 구성원

| 이름 | GitHub | 풀이 폴더 |
| --- | --- | --- |
| 유월 | <a href="https://github.com/vlmbuyd"><img src="https://avatars.githubusercontent.com/u/157789110?v=4&amp;s=80" width="48" height="48" alt=""><br>@vlmbuyd</a> | [`yuwol`](solutions/yuwol/) |
| Eastar-DS | <a href="https://github.com/Eastar-DS"><img src="https://avatars.githubusercontent.com/u/72285245?v=4&amp;s=80" width="48" height="48" alt=""><br>@Eastar-DS</a> | [`eastar-ds`](solutions/eastar-ds/) |
| 박건규 | <a href="https://github.com/geongyu09"><img src="https://avatars.githubusercontent.com/u/67491015?v=4&amp;s=80" width="48" height="48" alt=""><br>@geongyu09</a> | [`geongyu09`](solutions/geongyu09/) |

새 구성원은 첫 PR에서 위 표에 자기 이름, GitHub 계정, 풀이 폴더에 쓸 영문 이름을 추가합니다.

## 폴더 구조

```text
solutions/
└── yuwol/
    ├── programmers/
    │   └── 42576/
    │       ├── solution.js
    │       └── README.md
    └── baekjoon/
        └── 1000/
            ├── solution.js
            └── README.md
```

풀이 하나는 `solutions/<구성원>/<플랫폼>/<문제번호>/`에 저장합니다. 다른 사람의 풀이도 같은 플랫폼과 문제 번호로 찾을 수 있어요.

- `solution.js`에는 채점 사이트에 제출할 JavaScript 코드를 넣습니다. 프로그래머스 문제는 `solution` 함수로 작성하고, 백준 문제는 표준 입력을 읽어 결과를 출력하는 코드로 작성합니다.
- `README.md`에는 문제 링크, 풀이 방법을 고른 이유, 시간과 공간 복잡도, 확인한 예제를 적습니다. 해시나 BFS처럼 풀이에 사용한 기법도 여기에 적어요. [풀이 노트 양식](.agents/skills/submit-solution/assets/notes.md)

## 풀이 제출

### 풀이 제출 스킬 실행하기

로컬에서 실행한다면 저장소를 열고 Node.js와 GitHub 로그인 상태를 확인합니다. 클라우드에서는 GitHub에서 이 저장소를 연결한 뒤 작업 입력창에 스킬 이름과 문제 주소를 보냅니다. [Claude Code 클라우드 안내](https://code.claude.com/docs/en/claude-code-on-the-web), [Codex 클라우드 안내](https://learn.chatgpt.com/docs/cloud)

Claude Code에서는 `/submit-solution` 뒤에 문제 주소를 붙여 입력합니다.

```text
/submit-solution https://school.programmers.co.kr/learn/courses/30/lessons/42576
```

Codex에서는 `$submit-solution`으로 실행합니다.

```text
$submit-solution https://school.programmers.co.kr/learn/courses/30/lessons/42576
```

AI가 문제를 읽고 JavaScript 풀이와 풀이 노트를 만들어 예제를 검사합니다. 직접 작성한 코드와 메모가 있으면 주소와 함께 보내세요. 클라우드에서 GitHub 계정을 확인할 수 없을 때는 `구성원: yuwol`처럼 폴더 이름을 알려 주세요.

문제 페이지를 읽을 수 없으면 링크와 함께 제목, 문제 조건, 입출력 형식과 예제를 붙여 넣으세요. GitHub 쓰기 권한이 있으면 스킬이 PR을 열고 링크를 돌려줍니다. 환경에서 PR 생성에 사용자 조작이 필요하면 작업 결과의 제목과 본문으로 PR을 열 수 있습니다.

### 직접 제출하기

1. 최신 `main`에서 문제 브랜치를 만들고 자기 폴더에 풀이 코드와 노트를 작성합니다.
2. `node --check`에 풀이 파일 경로를 넘겨 문법을 검사하고, 채점 사이트나 로컬에서 예제를 실행합니다.
3. GitHub에서 대상 브랜치를 `main`으로 지정해 문제마다 PR을 열고, 리뷰에서 함께 볼 부분을 적습니다.

| 항목 | 예시 |
| --- | --- |
| 브랜치 | `solve/yuwol/programmers-42576` |
| 커밋 | `solve(programmers-42576): 완주하지 못한 선수` |
| PR 제목 | `[PGS 42576] 완주하지 못한 선수 (유월)` |

백준의 플랫폼 경로와 브랜치 표기는 `baekjoon`을 쓰고, PR 제목에는 `[BOJ 1000]`처럼 표시합니다. PR 본문은 [PR 양식](.github/pull_request_template.md)을 따르면 됩니다.

구성과 제출 방식은 [알고있따 스터디 저장소](https://github.com/woowacourse-study/2026-fe-algorithm-study)를 참고했습니다.
