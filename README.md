# tenq. — web prototype

`index.html` 하나로 끝나는 정적 체험 페이지입니다. 빌드도, 서버도, 외부 요청도 없습니다.

## 무엇인지

- 텐큐(TENQ) 브랜드·UI 규격(08장)과 다국어 규격(12장)에 맞춘 모바일 우선 프로토타입.
- 대기 화면(09:00–22:00 ET): 12칸 원형 시계 카운트다운, 다음 오픈까지 남은 시간.
- 질문 화면(22:00–09:00 ET): 한 화면 한 문항, 10점 진행 표시, 200ms 자동 전환, 짧은 햅틱.
- 다국어: English / 한국어 / 日本語 / ไทย / Français 즉시 전환.
- 체험 모드 토글: 열린 시간이 아니어도 10문항을 미리 해 볼 수 있습니다.
- 결과 화면: **128개의 가상 응답**으로 만든 샘플이며, 화면 안에서 그렇게 밝힙니다. 실제 운영에서는 제출된 응답만 집계하고 응답이 없으면 "아직 응답이 없습니다"로 표시한다는 문구가 함께 있습니다.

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
4. 필요하면 저장소 설명에 "tenq. prototype — sample data only"를 적어 둡니다.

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
- 피클 미니앱 사본은 `work/tenq/mini-app/index.html`이며, 두 파일은 같은 내용입니다. 고칠 때는 양쪽을 함께 갱신하고 `mini-app update`로 미니앱도 갱신합니다.
