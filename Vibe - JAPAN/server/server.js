/**
 * 일본어 퀴즈 사이트 API (프로모션 수신 - Resend)
 * 정적 파일 제공 + POST /api/subscribe
 */
import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

const PORT = process.env.PORT || 3000;
const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "";

app.use(cors());
app.use(express.json());

/* 정적 파일 (상위 폴더의 index.html, app.js, styles.css) */
app.use(express.static(path.join(__dirname, "..")));

/* 프로모션 수신 등록 */
app.post("/api/subscribe", async (req, res) => {
  const { name, email } = req.body || {};

  if (!email || typeof email !== "string") {
    return res.status(400).json({ message: "이메일을 입력해 주세요." });
  }

  const trimmedEmail = email.trim();
  const trimmedName = (name && typeof name === "string" ? name.trim() : "") || "登録者";

  const nameParts = trimmedName.split(/\s+/);
  const firstName = nameParts[0] || trimmedName;
  const lastName = nameParts.slice(1).join(" ") || "";

  try {
    /* Resend: 연락처 추가 (프로모션 발송용) */
    const { error: contactError } = await resend.contacts.create({
      email: trimmedEmail,
      firstName,
      lastName,
      unsubscribed: false,
    });

    if (contactError) {
      if (contactError.message && /already exists|duplicate/i.test(contactError.message)) {
        return res.status(200).json({ success: true, message: "이미 등록된 이메일입니다." });
      }
      console.error("Resend contact error:", contactError);
      return res.status(500).json({ message: "등록에 실패했습니다. 잠시 후 다시 시도해 주세요." });
    }

    /* 관리자에게 신규 수신자 알림 이메일 (선택) */
    if (ADMIN_EMAIL && process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: ADMIN_EMAIL,
        subject: "[日本語クイズ] プロモーション新規登録",
        text: `名前: ${trimmedName}\nメール: ${trimmedEmail}`,
      });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Subscribe error:", err);
    return res.status(500).json({ message: "등록에 실패했습니다. 잠시 후 다시 시도해 주세요." });
  }
});

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
  if (!process.env.RESEND_API_KEY) console.warn("RESEND_API_KEY is not set. /api/subscribe will fail.");
});
