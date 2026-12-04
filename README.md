# 2026 프론트엔드 알고리즘 스터디

JavaScript로 코딩 테스트를 준비하고, PR에서 같은 문제의 풀이를 비교합니다.

당분간 [프로그래머스 코딩테스트 고득점 Kit](https://school.programmers.co.kr/learn/challenges?tab=algorithm_practice_kit)의 문제를 풉니다.

## 👥 스터디 구성원

| | | |
| :---: | :---: | :---: |
| <a href="https://github.com/vlmbuyd"><img src="https://avatars.githubusercontent.com/u/157789110?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>유월</sub></a> | <a href="https://github.com/Eastar-DS"><img src="https://avatars.githubusercontent.com/u/72285245?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>이스타</sub></a> | <a href="https://github.com/geongyu09"><img src="https://avatars.githubusercontent.com/u/67491015?v=4&amp;s=160" width="80" height="80" alt=""><br><sub>도넛</sub></a> |

<!-- GitHub 계정별 구성원 폴더 이름
vlmbuyd = sixmonth / 유월
Eastar-DS = eastar / 이스타
geongyu09 = donut / 도넛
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
/submit 42576
풀이 코드: ./my-solution.js
풀이 과정: 동명이인까지 세기 위해 Set 대신 Map을 사용했습니다.
```

번호만 보내면 프로그래머스로 조회합니다. 링크나 `BOJ 1000`도 사용할 수 있습니다. 코드만 보내면 빠진 정보를 묻고, 문제만 보내면 AI가 풀이와 노트를 작성합니다.

풀이를 검증한 뒤 공용 `main`으로 PR을 엽니다. 개인 포크에서도 제출할 수 있습니다. 직접 제출할 때는 PR 하나에 풀이 하나를 담고 노트를 링크합니다. [제출 스킬](.agents/skills/submit/SKILL.md), [PR 양식](.github/pull_request_template.md)

구성과 제출 방식은 [알고있따 스터디 저장소](https://github.com/woowacourse-study/2026-fe-algorithm-study)를 참고했습니다.
