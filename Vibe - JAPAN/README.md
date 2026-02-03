# 日本語クイズ | 일본어 단어 퀴즈

JLPT N5~N1 난이도 선택 퀴즈 & Resend 프로모션 수신

## 실행 방법

### 1) 퀴즈만 사용 (프로모션 폼 동작 안 함)

- `index.html`을 브라우저에서 열거나
- 로컬 서버: `npx serve .` 후 `http://localhost:3000` 접속

### 2) 프로모션 수신(Resend)까지 사용

1. **서버 설정**

   ```bash
   cd server
   cp .env.example .env
   # .env 에 RESEND_API_KEY, FROM_EMAIL, ADMIN_EMAIL 등 설정
   npm install
   npm start
   ```

2. 브라우저에서 **http://localhost:3000** 접속 (같은 서버에서 정적 파일 + API 제공)

3. **Resend 설정**
   - [Resend](https://resend.com) 가입 후 API 키 발급
   - `.env`에 `RESEND_API_KEY=re_xxxx` 설정
   - 프로모션 메일 발송 시 사용할 발신 이메일(`FROM_EMAIL`)은 Resend에서 도메인 인증 필요 (테스트 시 `onboarding@resend.dev` 사용 가능)
   - 신규 수신자 등록 시 알림 받을 이메일은 `ADMIN_EMAIL`에 설정 (선택)

## 수정사항 → GitHub → Vercel 반영 (설치·작업 없이)

- **AI가 수정할 때마다** 이쪽에서 `git add` → `git commit` 까지 실행해 둡니다.
- **GitHub/Vercel 반영**은 이 환경에서 `git push`를 할 수 없어, 아래 중 하나만 **1회 설정**하면 됩니다.

### 방법 A – macOS: 1분마다 자동 푸시 (확장·작업 없음)

1. 터미널에서 한 번만 실행 (경로는 프로젝트 폴더로 맞춰 주세요):

```bash
PROJECT="/Users/phj/Desktop/Vibe - JAPAN"
mkdir -p ~/Library/LaunchAgents
plist=~/Library/LaunchAgents/com.japan-quiz.autopush.plist
cat > "$plist" << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>com.japan-quiz.autopush</string>
  <key>ProgramArguments</key>
  <array><string>$PROJECT/auto-push.sh</string></array>
  <key>StartInterval</key><integer>60</integer>
  <key>WorkingDirectory</key><string>$PROJECT</string>
</dict>
</plist>
EOF
launchctl load "$plist"
```

2. 이후에는 **AI가 수정·커밋할 때마다** 최대 1분 안에 자동으로 `git push` 되어 [GitHub](https://github.com/gudwns933-coder/JAPAN_QUIZ)와 Vercel에 반영됩니다. 확장 설치나 Watch and Deploy 작업은 필요 없습니다.

3. 자동 푸시를 끄려면: `launchctl unload ~/Library/LaunchAgents/com.japan-quiz.autopush.plist`

### 방법 B – 수동 푸시

AI가 수정한 뒤 GitHub/Vercel에 반영하려면 터미널에서 한 번만 실행:

```bash
cd "/Users/phj/Desktop/Vibe - JAPAN"
git push origin main
```

### git push 해도 아무 일도 안 할 때 (인증)

`git push origin main` 실행 시 멈추거나, 아무 메시지 없이 끝나거나, `Authentication failed` 가 나오면 **GitHub 인증** 문제입니다.

**HTTPS 사용 중이라면 (지금 원격 주소가 `https://github.com/...`):**

1. GitHub에서는 **비밀번호로 푸시가 안 됩니다.** **Personal Access Token(PAT)** 이 필요합니다.
2. [GitHub → Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens) 에서 **Generate new token (classic)** 선택.
3. `repo` 권한 체크 후 토큰 생성하고, **생긴 토큰을 복사**해 둡니다 (한 번만 보입니다).
4. 터미널에서 다시 `git push origin main` 실행.
5. **Username:** 에는 GitHub 아이디, **Password:** 에는 **복사한 토큰**을 붙여넣기 (비밀번호 아님).

한 번 성공하면 macOS 키체인에 저장돼서, 다음부터는 푸시만 하면 됩니다.

**SSH로 바꾸고 싶다면 (토큰 대신 SSH 키 사용):**

```bash
git remote set-url origin git@github.com:gudwns933-coder/JAPAN_QUIZ.git
git push origin main
```

SSH 키가 GitHub에 등록되어 있어야 합니다. ([GitHub → Settings → SSH and GPG keys](https://github.com/settings/keys))

## Vercel 배포 (404 해결)

- **Root Directory**: 저장소에 `Vibe - JAPAN` 폴더가 있으면, Vercel 프로젝트 설정에서 **Root Directory**를 `Vibe - JAPAN`으로 지정하세요. (Settings → General → Root Directory)
- **Framework Preset**: Other (또는 None)로 두면 정적 HTML로 배포됩니다. `vercel.json`에 `"framework": null`이 설정되어 있습니다.

## 기능

- **JLPT N5 ~ N1** 난이도 선택 (좌측 메뉴 또는 시작 화면 셀렉트)
- 문제 수·모드(일본어→한국어 / 한국어→일본어) 선택
- **프로모션 수신**: 이름·이메일·전화번호 입력 → Resend로 연락처 추가 + 관리자에게 알림 메일 발송
