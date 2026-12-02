# 2026 프론트엔드 알고리즘 스터디

## 스터디 목적

JavaScript로 알고리즘 문제를 풀며 코딩 테스트를 준비합니다. 풀이 노트에 막혔던 부분과 풀이 방법을 고른 이유를 기록하고, PR에서 서로의 코드와 노트를 읽고 질문합니다.

## 👥 스터디 구성원

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/vlmbuyd"><img src="https://avatars.githubusercontent.com/u/157789110?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>유월</sub></a> | <a href="https://github.com/Eastar-DS"><img src="https://avatars.githubusercontent.com/u/72285245?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>이스타</sub></a> | <a href="https://github.com/geongyu09"><img src="https://avatars.githubusercontent.com/u/67491015?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>도넛</sub></a> |

<!-- GitHub 계정별 구성원 폴더 이름
vlmbuyd = sixmonth
Eastar-DS = eastar
geongyu09 = donut
-->

새 구성원은 첫 PR에서 위 표에 프로필을 추가하고, README 원본에 GitHub 계정과 구성원 폴더 이름을 등록합니다.

## 폴더 구조

```text
problems/
├── pgs-42576/
│   ├── sixmonth/
│   │   ├── solution.js
│   │   └── README.md
│   └── donut/
│       ├── solution.js
│       └── README.md
└── boj-1000/
    └── eastar/
        ├── solution.js
        └── README.md
```

같은 문제의 풀이는 `problems/<플랫폼 약어>-<문제 번호>/` 아래에서 구성원별로 모아 봅니다. 프로그래머스는 `pgs`, 백준은 `boj`로 표기합니다. 해시나 BFS처럼 풀이마다 달라질 수 있는 주제는 각자의 풀이 노트에 적습니다.

- `solution.js`에는 채점 사이트에 제출할 JavaScript 코드를 넣습니다. 프로그래머스 문제는 `solution` 함수로 작성하고, 백준 문제는 표준 입력을 읽어 결과를 출력하는 코드로 작성합니다.
- 구성원 폴더의 `README.md`에는 문제 제목과 원문 링크, 처음 생각한 방법, 최종 풀이를 고른 이유, 확인한 예제를 적습니다. [풀이 노트 양식](.agents/skills/submit/assets/notes.md)

## 풀이 제출

### 스킬로 제출하기

저장소를 연 뒤 Claude Code에서는 `/submit`, Codex에서는 `$submit`을 입력합니다. 문제 링크나 `BOJ 1000`처럼 플랫폼과 번호를 보냅니다. 코드만 보내도 되며, 문제를 특정할 정보가 부족하면 스킬이 필요한 항목만 묻습니다.

번호를 모르면 플랫폼과 제목을 알려 주세요. 코드와 메모는 붙여 넣거나 작업 환경에서 읽을 수 있는 파일 경로를 적어도 됩니다.

아래는 Claude Code에 풀이 파일과 짧은 메모를 보내는 예시입니다.

```text
/submit https://school.programmers.co.kr/learn/courses/30/lessons/42576
풀이 코드: ./my-solution.js
풀이 과정: 처음에는 Set을 생각했는데 동명이인을 구분할 수 없어서 Map으로 이름별 인원 수를 셌어요.
```

메모는 처음 떠올린 방법과 최종 풀이를 고른 이유를 한두 문장으로 적으면 됩니다. 스킬은 메모를 구성원 폴더의 `README.md`에 정리하고, PR 본문에는 풀이 요약과 노트 링크를 넣습니다. 문제만 알려 주면 AI가 풀이와 노트를 작성합니다.

로컬에서 실행한다면 Node.js와 GitHub 로그인 상태를 확인합니다. 클라우드에서는 GitHub 저장소를 연결한 뒤 시작합니다. 스킬이 GitHub 계정을 확인할 수 없으면 `구성원: sixmonth`처럼 풀이 폴더 이름을 알려 주세요. [Claude Code 클라우드 안내](https://code.claude.com/docs/en/claude-code-on-the-web), [Codex 클라우드 안내](https://learn.chatgpt.com/docs/cloud)

문제 페이지가 열리지 않으면 링크와 함께 제목, 조건, 입출력 형식과 예제를 보냅니다. 환경에 따라 PR 생성은 작업 결과 화면에서 마무리할 수 있습니다.

### 공용 저장소와 포크

| 작업하는 저장소 | 푸시할 브랜치 |
| --- | --- |
| 공용 저장소 | 공용 `main`에서 만든 풀이 브랜치 |
| 개인 포크 | 포크의 기본 브랜치. 다른 PR이 기본 브랜치를 쓰고 있거나 공용 `main`에 없는 커밋이 있으면 풀이 브랜치 |

스킬은 현재 작업 중인 개인 포크를 우선 사용합니다. 공용 저장소에서는 쓰기 권한이 있으면 풀이 브랜치에 푸시하고, 권한이 없으면 개인 포크를 사용합니다. 개인 포크가 필요하고 아직 없다면 생성합니다.

`포크로 제출`이나 `공용 저장소에서 제출`처럼 방식을 지정할 수도 있습니다. 두 방식 모두 공용 저장소의 `main`으로 PR을 엽니다.

### GitHub에서 직접 제출하기

1. 공용 저장소의 최신 `main`을 기준으로 작업을 시작합니다. 위 표에서 작업하는 저장소에 맞는 브랜치를 고릅니다.
2. 문제 폴더 아래 자기 폴더에 `solution.js`와 풀이 노트 `README.md`를 작성합니다. `node --check`로 문법을 검사하고 예제를 실행합니다.
3. 문제마다 PR을 하나씩 열고, 본문에 풀이 요약과 자기 풀이 노트 링크를 적습니다.

| 항목 | 예시 |
| --- | --- |
| 브랜치 | `solve/sixmonth/pgs-42576` |
| 커밋 | `solve(pgs-42576): 완주하지 못한 선수` |
| PR 제목 | `[PGS 42576] 완주하지 못한 선수 (유월)` |

백준 문제의 PR 제목에는 `[BOJ 1000]`처럼 표시합니다. PR 본문은 [PR 양식](.github/pull_request_template.md)을 따르면 됩니다.

구성과 제출 방식은 [알고있따 스터디 저장소](https://github.com/woowacourse-study/2026-fe-algorithm-study)를 참고했습니다.
