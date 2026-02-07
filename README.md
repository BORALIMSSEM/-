<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Netlify로 배포하기

프로젝트는 Vite 정적 빌드를 사용하며 `netlify.toml`에 배포 설정과 SPA 리다이렉트가 포함되어 있습니다.

- GitHub(또는 원격 git)에 코드를 푸시합니다.
- Netlify 사이트에서 "New site from Git"을 선택하고 저장소를 연결하세요.
- 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `dist`

환경변수가 필요한 경우(예: `GEMINI_API_KEY`, NEIS 관련 키 등) Netlify 사이트의 Settings > Environment > Environment variables에서 추가하세요.

명령줄로 배포하려면 (선택):

```powershell
npm install -g netlify-cli
netlify login
npm run build
netlify deploy --dir=dist          # 임시(스테이징) 배포
netlify deploy --prod --dir=dist # 프로덕션 배포
```

문제가 있거나 자동화(예: GitHub Actions)를 원하면 알려주세요.
