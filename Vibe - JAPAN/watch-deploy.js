/**
 * 파일 변경 감지 → 자동 git add / commit / push
 * 프로젝트 폴더에서 한 번 실행해 두면, 저장할 때마다 GitHub → Vercel 반영
 */
const { watch } = require("fs");
const { join } = require("path");
const { execSync } = require("child_process");

const ROOT = join(__dirname);
const IGNORE = new Set([".git", "node_modules", ".env"]);
const DEBOUNCE_MS = 2500;
let timer = null;

function run(cmd) {
  try {
    execSync(cmd, { cwd: ROOT, stdio: "inherit" });
    return true;
  } catch (e) {
    return false;
  }
}

function deploy() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    const msg = "auto: " + new Date().toISOString().slice(0, 19).replace("T", " ");
    console.log("\n[watch-deploy] 변경 감지 → 푸시 중...");
    if (!run("git add -A")) return;
    try {
      execSync("git diff --staged --quiet", { cwd: ROOT });
      return; // 변경 없음
    } catch (_) {}
    if (!run('git commit -m "' + msg.replace(/"/g, '\\"') + '"')) return;
    if (run("git push origin main")) {
      console.log("[watch-deploy] GitHub 푸시 완료. Vercel 자동 배포됩니다.\n");
    }
  }, DEBOUNCE_MS);
}

console.log("[watch-deploy] 감시 중... (파일 저장 시 자동 푸시)\n");

watch(ROOT, { recursive: true }, (event, filename) => {
  if (!filename) return;
  const part = filename.split(/[/\\]/)[0];
  if (IGNORE.has(part)) return;
  deploy();
});
