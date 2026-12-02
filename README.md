# 2026 프론트엔드 알고리즘 스터디

JavaScript로 코딩 테스트를 준비하고, PR에서 같은 문제의 풀이를 비교합니다.

## 👥 스터디 구성원

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/vlmbuyd"><img src="https://avatars.githubusercontent.com/u/157789110?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>유월</sub></a> | <a href="https://github.com/Eastar-DS"><img src="https://avatars.githubusercontent.com/u/72285245?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>이스타</sub></a> | <a href="https://github.com/geongyu09"><img src="https://avatars.githubusercontent.com/u/67491015?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>도넛</sub></a> |

<!-- GitHub 계정별 구성원 폴더 이름
vlmbuyd = sixmonth
Eastar-DS = eastar
geongyu09 = donut
-->

## 폴더 구조

```text
problems/
├── pgs-42576-완주하지-못한-선수/
│   ├── sixmonth/
│   │   ├── solution.js
│   │   └── README.md
│   └── donut/
└── boj-1000-a-plus-b/
```

문제 폴더 이름은 `<플랫폼>-<번호>-<제목>`으로 짓습니다. 같은 문제 폴더 아래 각자 `solution.js`와 풀이 노트 `README.md`를 둡니다. [풀이 노트 양식](.agents/skills/submit/assets/notes.md)

## 풀이 제출

Claude Code에서 저장소를 열고 `/submit`을 입력합니다. Codex에서는 `$submit`을 사용합니다.

```text
/submit https://school.programmers.co.kr/learn/courses/30/lessons/42576
풀이 코드: ./my-solution.js
풀이 과정: 동명이인까지 세기 위해 Set 대신 Map을 사용했습니다.
```

문제는 링크나 `BOJ 1000`처럼 플랫폼과 번호로 알려 주세요. 코드만 보내면 필요한 문제 정보를 묻고, 문제만 알려 주면 AI가 풀이와 노트를 작성합니다. 코드와 메모는 직접 붙여 넣거나 파일 경로로 전달할 수 있습니다.

스킬이 코드를 검증하고 메모를 풀이 노트에 정리한 뒤 PR을 엽니다. 공용 저장소의 풀이 브랜치와 개인 포크 모두 공용 `main`으로 제출합니다. PR을 직접 열 때는 한 PR에 자기 풀이 하나를 담고 노트 링크를 붙입니다. [제출 스킬](.agents/skills/submit/SKILL.md), [PR 양식](.github/pull_request_template.md)

구성과 제출 방식은 [알고있따 스터디 저장소](https://github.com/woowacourse-study/2026-fe-algorithm-study)를 참고했습니다.
