#!/bin/bash
# 주기적으로 실행되면 로컬 커밋을 GitHub에 푸시 (AI 수정분 자동 반영)
cd "$(dirname "$0")"
git push origin main 2>/dev/null || true
