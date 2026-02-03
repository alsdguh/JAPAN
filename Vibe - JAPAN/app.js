/**
 * 일본어 단어 퀴즈 앱 (JLPT N5~N1, 프로모션 수신)
 * 단어 jlpt: 5=N5(가장 쉬움) ~ 1=N1(가장 어려움)
 */
const VOCABULARY = [
  { jp: "水", kr: "물", jlpt: 5 },
  { jp: "火", kr: "불", jlpt: 5 },
  { jp: "山", kr: "산", jlpt: 5 },
  { jp: "川", kr: "강", jlpt: 5 },
  { jp: "人", kr: "사람", jlpt: 5 },
  { jp: "日", kr: "날, 해", jlpt: 5 },
  { jp: "月", kr: "달", jlpt: 5 },
  { jp: "木", kr: "나무", jlpt: 5 },
  { jp: "金", kr: "금, 돈", jlpt: 5 },
  { jp: "土", kr: "흙", jlpt: 5 },
  { jp: "食べる", kr: "먹다", jlpt: 5 },
  { jp: "飲む", kr: "마시다", jlpt: 5 },
  { jp: "行く", kr: "가다", jlpt: 5 },
  { jp: "来る", kr: "오다", jlpt: 5 },
  { jp: "見る", kr: "보다", jlpt: 5 },
  { jp: "聞く", kr: "듣다, 묻다", jlpt: 5 },
  { jp: "読む", kr: "읽다", jlpt: 5 },
  { jp: "書く", kr: "쓰다", jlpt: 5 },
  { jp: "話す", kr: "말하다", jlpt: 5 },
  { jp: "勉強", kr: "공부", jlpt: 5 },
  { jp: "学校", kr: "학교", jlpt: 5 },
  { jp: "先生", kr: "선생님", jlpt: 5 },
  { jp: "友達", kr: "친구", jlpt: 5 },
  { jp: "家族", kr: "가족", jlpt: 5 },
  { jp: "朝", kr: "아침", jlpt: 5 },
  { jp: "昼", kr: "낮", jlpt: 5 },
  { jp: "夜", kr: "밤", jlpt: 5 },
  { jp: "今日", kr: "오늘", jlpt: 5 },
  { jp: "明日", kr: "내일", jlpt: 5 },
  { jp: "昨日", kr: "어제", jlpt: 5 },
  { jp: "元気", kr: "건강, 기운", jlpt: 4 },
  { jp: "好き", kr: "좋아함", jlpt: 4 },
  { jp: "大きい", kr: "크다", jlpt: 4 },
  { jp: "小さい", kr: "작다", jlpt: 4 },
  { jp: "新しい", kr: "새롭다", jlpt: 4 },
  { jp: "古い", kr: "오래되다", jlpt: 4 },
  { jp: "暑い", kr: "덥다", jlpt: 4 },
  { jp: "寒い", kr: "춥다", jlpt: 4 },
  { jp: "ありがとう", kr: "감사합니다", jlpt: 4 },
  { jp: "すみません", kr: "죄송합니다", jlpt: 4 },
  { jp: "おはよう", kr: "안녕 (아침)", jlpt: 4 },
  { jp: "こんにちは", kr: "안녕하세요", jlpt: 4 },
  { jp: "さようなら", kr: "안녕히 가세요", jlpt: 4 },
  { jp: "名前", kr: "이름", jlpt: 4 },
  { jp: "時間", kr: "시간", jlpt: 4 },
  { jp: "電話", kr: "전화", jlpt: 4 },
  { jp: "電車", kr: "전철", jlpt: 4 },
  { jp: "飛行機", kr: "비행기", jlpt: 3 },
  { jp: "旅行", kr: "여행", jlpt: 3 },
  { jp: "経済", kr: "경제", jlpt: 3 },
  { jp: "社会", kr: "사회", jlpt: 3 },
  { jp: "政治", kr: "정치", jlpt: 3 },
  { jp: "文化", kr: "문화", jlpt: 3 },
  { jp: "歴史", kr: "역사", jlpt: 3 },
  { jp: "自然", kr: "자연", jlpt: 3 },
  { jp: "環境", kr: "환경", jlpt: 3 },
  { jp: "技術", kr: "기술", jlpt: 3 },
  { jp: "研究", kr: "연구", jlpt: 3 },
  { jp: "開発", kr: "개발", jlpt: 3 },
  { jp: "経験", kr: "경험", jlpt: 3 },
  { jp: "生活", kr: "생활", jlpt: 3 },
  { jp: "仕事", kr: "일", jlpt: 3 },
  { jp: "会議", kr: "회의", jlpt: 3 },
  { jp: "予約", kr: "예약", jlpt: 3 },
  { jp: "準備", kr: "준비", jlpt: 3 },
  { jp: "確認", kr: "확인", jlpt: 3 },
  { jp: "参加", kr: "참가", jlpt: 3 },
  { jp: "成功", kr: "성공", jlpt: 3 },
  { jp: "失敗", kr: "실패", jlpt: 3 },
  { jp: "進歩", kr: "진보", jlpt: 3 },
  { jp: "変化", kr: "변화", jlpt: 3 },
  { jp: "成長", kr: "성장", jlpt: 3 },
  { jp: "努力", kr: "노력", jlpt: 3 },
  { jp: "自由", kr: "자유", jlpt: 3 },
  { jp: "平和", kr: "평화", jlpt: 3 },
  { jp: "安全", kr: "안전", jlpt: 3 },
  { jp: "説明", kr: "설명", jlpt: 2 },
  { jp: "意見", kr: "의견", jlpt: 2 },
  { jp: "理由", kr: "이유", jlpt: 2 },
  { jp: "方法", kr: "방법", jlpt: 2 },
  { jp: "可能性", kr: "가능성", jlpt: 2 },
  { jp: "責任", kr: "책임", jlpt: 2 },
  { jp: "影響", kr: "영향", jlpt: 2 },
  { jp: "関係", kr: "관계", jlpt: 2 },
  { jp: "理解", kr: "이해", jlpt: 2 },
  { jp: "表現", kr: "표현", jlpt: 2 },
  { jp: "判断", kr: "판단", jlpt: 2 },
  { jp: "選択", kr: "선택", jlpt: 2 },
  { jp: "決定", kr: "결정", jlpt: 2 },
  { jp: "実現", kr: "실현", jlpt: 2 },
  { jp: "実践", kr: "실천", jlpt: 2 },
  { jp: "改善", kr: "개선", jlpt: 2 },
  { jp: "改革", kr: "개혁", jlpt: 2 },
  { jp: "解決", kr: "해결", jlpt: 2 },
  { jp: "検討", kr: "검토", jlpt: 2 },
  { jp: "検証", kr: "검증", jlpt: 2 },
  { jp: "評価", kr: "평가", jlpt: 2 },
  { jp: "比較", kr: "비교", jlpt: 2 },
  { jp: "対比", kr: "대비", jlpt: 2 },
  { jp: "対応", kr: "대응", jlpt: 2 },
  { jp: "処理", kr: "처리", jlpt: 2 },
  { jp: "管理", kr: "관리", jlpt: 2 },
  { jp: "実施", kr: "실시", jlpt: 2 },
  { jp: "適用", kr: "적용", jlpt: 2 },
  { jp: "批判", kr: "비판", jlpt: 1 },
  { jp: "分析", kr: "분석", jlpt: 1 },
  { jp: "議論", kr: "논의", jlpt: 1 },
  { jp: "主張", kr: "주장", jlpt: 1 },
  { jp: "批判的", kr: "비판적", jlpt: 1 },
  { jp: "抽象的", kr: "추상적", jlpt: 1 },
  { jp: "具体的", kr: "구체적", jlpt: 1 },
  { jp: "客観的", kr: "객관적", jlpt: 1 },
  { jp: "主観的", kr: "주관적", jlpt: 1 },
  { jp: "論理的", kr: "논리적", jlpt: 1 },
  { jp: "合理的", kr: "합리적", jlpt: 1 },
  { jp: "効率的", kr: "효율적", jlpt: 1 },
  { jp: "創造的", kr: "창조적", jlpt: 1 },
  { jp: "相対的", kr: "상대적", jlpt: 1 },
  { jp: "絶対的", kr: "절대적", jlpt: 1 },
  { jp: "普遍的", kr: "보편적", jlpt: 1 },
  { jp: "個別的", kr: "개별적", jlpt: 1 },
  { jp: "総合的", kr: "종합적", jlpt: 1 },
  { jp: "体系的", kr: "체계적", jlpt: 1 },
  { jp: "理論的", kr: "이론적", jlpt: 1 },
  { jp: "実践的", kr: "실천적", jlpt: 1 },
  { jp: "学術的", kr: "학술적", jlpt: 1 },
  { jp: "哲学的", kr: "철학적", jlpt: 1 },
  { jp: "政治的", kr: "정치적", jlpt: 1 },
  { jp: "経済的", kr: "경제적", jlpt: 1 },
  { jp: "社会的", kr: "사회적", jlpt: 1 },
  { jp: "文化的", kr: "문화적", jlpt: 1 },
  { jp: "歴史的", kr: "역사적", jlpt: 1 },
  { jp: "多角的", kr: "다각적", jlpt: 1 },
  { jp: "本質的", kr: "본질적", jlpt: 1 },
  { jp: "必然的", kr: "필연적", jlpt: 1 },
  { jp: "偶然的", kr: "우연적", jlpt: 1 },
];

const JLPT_LEVELS = [
  { value: 5, label: "N5 (초급)" },
  { value: 4, label: "N4" },
  { value: 3, label: "N3" },
  { value: 2, label: "N2" },
  { value: 1, label: "N1 (고급)" },
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const quizCountSelect = document.getElementById("quiz-count");
const quizModeSelect = document.getElementById("quiz-mode");
const jlptLevelSelect = document.getElementById("jlpt-level");
const startBtn = document.getElementById("start-btn");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const questionLabel = document.getElementById("question-label");
const questionWord = document.getElementById("question-word");
const choicesContainer = document.getElementById("choices");
const nextBtn = document.getElementById("next-btn");
const scoreValue = document.getElementById("score-value");
const totalValue = document.getElementById("total-value");
const scoreMessage = document.getElementById("score-message");
const resultSummary = document.getElementById("result-summary");
const retryBtn = document.getElementById("retry-btn");
const homeBtn = document.getElementById("home-btn");

let state = {
  questions: [],
  currentIndex: 0,
  score: 0,
  total: 0,
  mode: "jp-to-kr",
  jlptLevel: 5,
  selectedAnswer: null,
};
let answersLog = [];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getVocabularyByLevel(level) {
  return VOCABULARY.filter((v) => v.jlpt === level);
}

function pickQuestions(count, jlptLevel) {
  const pool = getVocabularyByLevel(jlptLevel);
  if (pool.length === 0) return [];
  const shuffled = shuffle(pool);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((s) => s.classList.remove("active"));
  screen.classList.add("active");
}

function startQuiz() {
  const count = parseInt(quizCountSelect.value, 10);
  const jlptLevel = parseInt(jlptLevelSelect.value, 10);
  state.mode = quizModeSelect.value;
  state.jlptLevel = jlptLevel;
  state.questions = pickQuestions(count, jlptLevel);
  state.total = state.questions.length;
  if (state.total === 0) {
    alert("선택한 레벨(N" + jlptLevel + ")에 해당하는 단어가 없습니다. 다른 레벨을 선택해 주세요.");
    return;
  }
  state.currentIndex = 0;
  state.score = 0;
  state.selectedAnswer = null;
  answersLog = [];
  showScreen(quizScreen);
  renderQuestion();
}

function getCurrentQuestion() {
  return state.questions[state.currentIndex];
}

function getWrongOptions(correctKr, correctJp, count = 3) {
  let pool = getVocabularyByLevel(state.jlptLevel).filter(
    (v) => v.kr !== correctKr && v.jp !== correctJp
  );
  if (pool.length < count) {
    pool = VOCABULARY.filter((v) => v.kr !== correctKr && v.jp !== correctJp);
  }
  return shuffle(pool).slice(0, count).map((v) =>
    state.mode === "jp-to-kr" ? v.kr : v.jp
  );
}

function handleChoice(selected, buttonEl, correctAnswer) {
  if (state.selectedAnswer !== null) return;
  state.selectedAnswer = selected;
  answersLog[state.currentIndex] = { selected, correct: selected === correctAnswer };

  const buttons = choicesContainer.querySelectorAll(".choice");
  buttons.forEach((btn) => {
    btn.classList.add("disabled");
    if (btn.dataset.value === correctAnswer) btn.classList.add("correct");
    if (btn === buttonEl && selected !== correctAnswer) btn.classList.add("wrong");
  });

  if (selected === correctAnswer) state.score += 1;
  nextBtn.disabled = false;
}

function renderQuestion() {
  const q = getCurrentQuestion();
  const total = state.total;
  const current = state.currentIndex + 1;

  progressText.textContent = `${current} / ${total}`;
  progressFill.style.width = `${(current / total) * 100}%`;

  const isJpToKr = state.mode === "jp-to-kr";
  questionLabel.textContent = isJpToKr ? "다음 단어의 뜻은?" : "다음 뜻의 일본어는?";
  questionWord.textContent = isJpToKr ? q.jp : q.kr;

  const correctAnswer = isJpToKr ? q.kr : q.jp;
  const wrongOptions = getWrongOptions(q.kr, q.jp);
  const options = shuffle([correctAnswer, ...wrongOptions]);

  choicesContainer.innerHTML = "";
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.textContent = opt;
    btn.dataset.value = opt;
    btn.addEventListener("click", () => handleChoice(opt, btn, correctAnswer));
    choicesContainer.appendChild(btn);
  });

  nextBtn.disabled = true;
  nextBtn.textContent = state.currentIndex === state.total - 1 ? "결과 보기" : "다음";
}

function goNext() {
  state.currentIndex += 1;
  state.selectedAnswer = null;
  if (state.currentIndex >= state.total) {
    showResult();
    return;
  }
  renderQuestion();
}

function showResult() {
  showScreen(resultScreen);
  scoreValue.textContent = state.score;
  totalValue.textContent = state.total;
  const pct = state.total ? Math.round((state.score / state.total) * 100) : 0;
  if (pct >= 90) scoreMessage.textContent = "훌륭해요!";
  else if (pct >= 70) scoreMessage.textContent = "잘했어요!";
  else scoreMessage.textContent = "다시 도전해 보세요!";

  resultSummary.innerHTML = "";
  state.questions.forEach((q, i) => {
    const isJpToKr = state.mode === "jp-to-kr";
    const correctAnswer = isJpToKr ? q.kr : q.jp;
    const displayQ = isJpToKr ? q.jp : q.kr;
    const log = answersLog[i];
    const isCorrect = log ? log.correct : false;
    const item = document.createElement("div");
    item.className = "result-item " + (isCorrect ? "correct" : "wrong");
    const mark = isCorrect ? "○" : "×";
    item.innerHTML = `<span><span class="result-mark">${mark}</span> ${displayQ} → ${correctAnswer}</span>`;
    if (!isCorrect && log && log.selected) {
      const wrongSpan = document.createElement("span");
      wrongSpan.style.fontSize = "0.85rem";
      wrongSpan.style.color = "var(--wrong)";
      wrongSpan.textContent = ` (선택: ${log.selected})`;
      item.querySelector("span").appendChild(wrongSpan);
    }
    resultSummary.appendChild(item);
  });
}

/* 오늘 날짜 */
function setTodayDate() {
  const el = document.getElementById("today-date");
  if (!el) return;
  const d = new Date();
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
  const day = weekdays[d.getDay()];
  el.textContent = `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${day})`;
}

/* 상단·사이드바 링크 */
function initNavLinks() {
  const goStart = (e) => {
    e.preventDefault();
    showScreen(startScreen);
  };
  document.querySelectorAll(".nav-link, .category-link, #logo-link").forEach((a) => {
    a.addEventListener("click", goStart);
  });
}

/* JLPT 레벨 클릭 시 시작 화면에서 해당 레벨 선택 */
function initCategoryLevelLinks() {
  document.querySelectorAll("[data-jlpt]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      if (jlptLevelSelect) jlptLevelSelect.value = a.dataset.jlpt;
      showScreen(startScreen);
    });
  });
}

/* 프로모션 수신 폼 */
const API_BASE = window.API_BASE || "";

function initPromoForm() {
  const form = document.getElementById("promo-form");
  const feedback = document.getElementById("promo-feedback");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();

    if (!name || !email) {
      if (feedback) {
        feedback.textContent = "이름과 이메일을 입력해 주세요.";
        feedback.className = "form-feedback form-feedback-error";
      }
      return;
    }

    if (feedback) {
      feedback.textContent = "등록 중...";
      feedback.className = "form-feedback form-feedback-pending";
    }

    try {
      const res = await fetch(API_BASE + "/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (feedback) {
          feedback.textContent = data.message || "등록에 실패했습니다.";
          feedback.className = "form-feedback form-feedback-error";
        }
        return;
      }

      if (feedback) {
        feedback.textContent = "등록 완료! 프로모션 소식을 보내드립니다.";
        feedback.className = "form-feedback form-feedback-success";
      }
      form.reset();
    } catch (err) {
      if (feedback) {
        feedback.textContent = "연결 오류. 잠시 후 다시 시도해 주세요.";
        feedback.className = "form-feedback form-feedback-error";
      }
    }
  });
}

setTodayDate();
initNavLinks();
initCategoryLevelLinks();
initPromoForm();

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", goNext);
retryBtn.addEventListener("click", startQuiz);
homeBtn.addEventListener("click", () => showScreen(startScreen));
