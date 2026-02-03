#!/bin/bash
# 로컬 수정사항을 GitHub에 푸시 → Vercel 자동 배포
set -e
cd "$(dirname "$0")"
MSG="${1:-update: $(date '+%Y-%m-%d %H:%M')}"
git add -A
if git diff --staged --quiet; then
  echo "변경 사항이 없습니다."
  exit 0
fi
git commit -m "$MSG"
git push origin main
echo "GitHub 푸시 완료. Vercel에서 자동 배포됩니다."
