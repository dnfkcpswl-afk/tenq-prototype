# tenq. — web prototype (PWA)

`index.html` 하나로 끝나는 정적 페이지입니다. 빌드는 없고, 라이브일 때는 tenq. Worker API(`https://tenq-api.tenq-global.workers.dev`)만 직접 호출합니다.

## 라이브 / 이용 불가 구분

- 헤더 칩: `Live`(실서버 연결) · `Unavailable`(API 연결 실패). **체험(DEMO) 모드는 2026-12-10 삭제했습니다.**
- 라이브: `/api/edition/current`의 질문·창구를 쓰고, 마지막 질문 뒤 `/api/submit`으로 전송한 뒤 `/api/results`의 실제 집계를 보여 줍니다. 응답이 0명이면 “No responses yet”만 표시하고 샘플 숫자를 섞지 않습니다.
- 이용 불가: API 호출이 실패하면 숫자를 하나도 지어내지 않고 “이용할 수 없습니다(Unavailable)”만 보여 주며, 버튼을 누르면 API를 다시 조회합니다. 내장 문항 폴백도 없습니다 — 질문은 오직 API에서만 옵니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 전체(마크업·스타일·스크립트) |
| `manifest.webmanifest` | PWA 매니페스트 — name `tenq.`, `theme_color`/`background_color` `#F8F2E6`, `display` `standalone` |
| `sw.js` | 앱 셸 캐시 서비스 워커(페이지·매니페스트·아이콘) |
| `icon.svg` | 아이콘 원본(SVG) — 조명 등잔 마크 |
| `icon-192.png`, `icon-512.png` | 홈 화면 아이콘(512는 maskable 겸용) |
| `apple-touch-icon-180.png` | iOS 홈 화면 아이콘 |
| `robots.txt` | 크롤링 안내 — 기존 content signals 주석 블록 유지 + `Allow: /` + `Sitemap: https://tenq.world/sitemap.xml` |
| `sitemap.xml` | 공개 색인 URL 목록 (`https://tenq.world/` 1건) |
| `tools/make-icons.py` | `icon.svg`와 같은 도형으로 PNG 아이콘을 다시 만드는 스크립트 |

## 무엇인지

- 텐큐(TENQ) 브랜드·UI 규격(08장)과 다국어 규격(12장)에 맞춘 모바일 우선 프로토타입.
- 대기 화면(09:00–22:00 ET): 12칸 원형 시계 카운트다운, 다음 오픈까지 남은 시간.
- 첫 화면(랜딩): 개장 중에도 질문으로 바로 들어가지 않고, 오늘 날짜와 전등을 감싼 원형 시계, 마감까지 남은 시간을 먼저 보여 줍니다. 주 버튼은 “오늘의 10문항 시작하기”(일부 답한 경우 “이어서 하기”)이고, 그 아래 보조 버튼으로 오늘의 결과를 볼 수 있습니다. 이미 제출했다면 주 버튼이 결과 보기가 됩니다.
- 질문 화면(22:00–09:00 ET): 한 화면 한 문항, 10점 진행 표시, 200ms 자동 전환, 짧은 햅틱.
- 다국어: English / 한국어 / 日本語 / ไทย / Français 즉시 전환.
- 체험 모드 토글: 열린 시간이 아니어도 10문항을 미리 해 볼 수 있습니다.
- 결과 화면: **128개의 가상 응답**으로 만든 샘플이며, 화면 안에서 그렇게 밝힙니다. 실제 운영에서는 제출된 응답만 집계하고 응답이 없으면 "아직 응답이 없습니다"로 표시한다는 문구가 함께 있습니다.

## 홈 화면에 설치(PWA)

- Android Chrome: 주소창 메뉴 → **앱 설치** / **홈 화면에 추가**.
- iPhone Safari: 공유 → **홈 화면에 추가**.
- 설치 조건(HTTPS, 매니페스트, 192/512 아이콘, 서비스 워커)을 모두 갖췄습니다. `start_url`·`scope`가 `./`라 `https://dnfkcpswl-afk.github.io/tenq-prototype/` 하위 경로에서도 그대로 동작합니다.
- 서비스 워커는 **화면 이동은 네트워크 우선**(새 배포가 바로 반영됨), 아이콘·매니페스트는 캐시 우선이며 백그라운드에서 갱신합니다. `/api/` 요청은 절대 캐시하지 않습니다(백엔드를 붙일 때를 위한 규칙).
- 오프라인이 되면 마지막으로 받은 셸을 보여 줍니다.

## 공개 범위

- 계정, 로그인, 개인정보 수집, 쿠키, 분석 도구, 외부 폰트·스크립트·이미지 없음.
- 저장은 방문자 브라우저의 `localStorage`에만 남습니다(답변, 언어, 체험 모드).
- 백엔드·DB 없음. 제출한 답변이 어디로도 전송되지 않습니다.

## GitHub Pages로 올리기

1. 새 저장소를 만들고 이 `web/` 폴더의 내용을 저장소 루트에 둡니다.
   ```
   index.html
   README.md
   ```
2. 저장소 Settings → Pages → Source: `Deploy from a branch`, Branch: `main`, Folder: `/ (root)`.
3. 잠시 뒤 `https://<계정>.github.io/<저장소>/` 가 열립니다.
4. 저장소 설명은 "tenq. — Ten Questions. One World."로 둡니다(샘플 데이터 문구는 쓰지 않습니다).

명령줄로 올릴 경우:

```
git init
git add index.html README.md
git commit -m "tenq. prototype"
git branch -M main
git remote add origin git@github.com:<계정>/<저장소>.git
git push -u origin main
```

## 고칠 때

- 문항·선택지는 `index.html` 안 `CONTENT`(5개 언어 평행 배열), 응답 수치는 `COUNTS`, 선택지 ID는 `OPT_IDS`에 있습니다.
- 카운트다운은 `America/New_York` 기준으로 계산하며 서머타임을 자동 반영합니다.
- 아이콘을 고칠 때는 `icon.svg`를 고치고 `python3 tools/make-icons.py`로 PNG를 다시 만듭니다.
- 배포 후 페이지를 고쳤다면 `sw.js`의 `VERSION`을 올리세요. 그래야 이전 셸 캐시가 지워집니다.
- 피클 미니앱 사본은 `work/tenq/mini-app/index.html`이며, 두 파일은 같은 내용입니다. 미니앱은 네트워크가 막혀 있어 매니페스트·서비스 워커가 실제로 동작하지는 않지만, 상대경로 참조와 등록 코드가 조용히 넘어가도록 만들어 두었습니다. 고칠 때는 양쪽을 함께 갱신하고 `mini-app update`로 미니앱도 갱신합니다.
