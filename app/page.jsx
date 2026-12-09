"use client";

import { useEffect, useMemo, useState } from "react";

const subjects = [
  { id: "all", label: "전체 학습", icon: "✦" },
  { id: "korean", label: "국어", icon: "文" },
  { id: "english", label: "영어", icon: "A" },
  { id: "math", label: "수학", icon: "＋" }
];

const vocabulary = [
  { en: "discover", ko: "발견하다", example: "I want to discover something new." },
  { en: "protect", ko: "보호하다", example: "We should protect our planet." },
  { en: "curious", ko: "호기심이 많은", example: "She is curious about space." },
  { en: "journey", ko: "여행, 여정", example: "Learning is a wonderful journey." }
];

const quiz = [
  { q: "글에서 꿀벌의 춤이 하는 역할로 가장 알맞은 것은?", choices: ["다른 벌에게 먹이의 위치를 알린다", "벌집의 온도를 낮춘다", "천적을 쫓아낸다", "여왕벌을 선택한다"], answer: 0, explain: "꿀벌은 춤의 방향과 움직임으로 먹이가 있는 방향과 거리를 동료에게 전달해요." },
  { q: "글의 중심 내용으로 가장 알맞은 것은?", choices: ["꿀벌은 혼자 생활한다", "동물은 다양한 방법으로 정보를 주고받는다", "모든 동물은 소리로 대화한다", "곤충은 기억력이 없다"], answer: 1, explain: "글은 꿀벌의 춤을 사례로 들어 동물의 의사소통 방법이 다양하다는 점을 설명해요." }
];

const mathQuestions = [
  { q: "어느 도서관의 어린이 책은 240권입니다. 이 중 3/8이 과학책이라면 과학책은 몇 권일까요?", answer: "90", explain: "240 × 3/8 = 30 × 3 = 90(권)입니다." },
  { q: "직사각형의 가로는 12cm, 세로는 7cm입니다. 둘레는 몇 cm일까요?", answer: "38", explain: "(12 + 7) × 2 = 38(cm)입니다." }
];

export default function Home() {
  const [active, setActive] = useState("all");
  const [done, setDone] = useState([]);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [direction, setDirection] = useState("enko");
  const [mathAnswer, setMathAnswer] = useState("");
  const [mathSubmitted, setMathSubmitted] = useState(false);
  const [seconds, setSeconds] = useState(600);
  const [running, setRunning] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("baeeumon-progress");
      if (raw) setDone(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("baeeumon-progress", JSON.stringify(done)); } catch {}
  }, [done]);

  useEffect(() => {
    if (!running || seconds <= 0) return;
    const id = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running, seconds]);

  const complete = (id) => setDone(prev => prev.includes(id) ? prev : [...prev, id]);
  const currentWord = vocabulary[wordIndex];
  const timeText = useMemo(() => String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0"), [seconds]);
  const speak = (text) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    }
  };
  const resetKorean = () => { setAnswers({}); setSubmitted(false); };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActive("all")}>
          <span className="brand-mark">배</span>
          <span><b>배움ON</b><small>오늘도 한 걸음 성장!</small></span>
        </a>
        <div className="side-label">LEARNING</div>
        <nav className="nav-list">
          {subjects.map(s => <button key={s.id} className={active === s.id ? "nav-item active" : "nav-item"} onClick={() => setActive(s.id)}><span className="nav-icon">{s.icon}</span>{s.label}{active === s.id && <i />}</button>)}
        </nav>
        <div className="side-label tools-label">MY SPACE</div>
        <button className="nav-item" onClick={() => setSaved(v => !v)}><span className="nav-icon">♡</span>학습 기록</button>
        <div className="sidebar-bottom">
          <div className="mini-card"><div className="mini-spark">✧</div><b>꾸준함이 실력이 돼요</b><p>하루 20분, 작은 습관부터 시작해 봐요.</p></div>
          <div className="profile"><div className="avatar">학</div><div><b>나의 학습 공간</b><small>6학년 학습자</small></div><span>⌄</span></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">배움ON <span>/</span> {subjects.find(s => s.id === active)?.label || "전체 학습"}</div>
          <div className="top-actions"><span className="today-pill">☀ 오늘도 좋은 하루!</span><button className="help-button" aria-label="도움말">?</button></div>
        </header>

        <div className="content">
          {active === "all" && <>
            <section className="welcome">
              <div><div className="eyebrow">YOUR DAILY LEARNING</div><h1>반가워요! 오늘도<br/><em>배움의 문을 열어볼까요?</em></h1><p>조금씩 꾸준히, 어제보다 더 성장하는 하루를 만들어요.</p><button className="primary-btn" onClick={() => setActive("korean")}>오늘의 학습 시작하기 <span>→</span></button></div>
              <div className="welcome-art"><div className="sun">✦</div><div className="book book-back"></div><div className="book book-front"><span>오늘의<br/>배움</span><b>✧</b></div><div className="plant">♧</div><div className="art-dot dot-one"></div><div className="art-dot dot-two"></div></div>
            </section>
            <div className="section-heading"><div><div className="eyebrow">MY LEARNING</div><h2>오늘의 학습</h2></div><span className="muted">나에게 맞는 과목을 골라보세요</span></div>
            <div className="subject-grid">
              <button className="subject-card korean-card" onClick={() => setActive("korean")}><div className="card-top"><span className="subject-icon">文</span><span className="card-arrow">↗</span></div><div className="card-tag">READING · 국어</div><h3>생각을 키우는<br/>독해 연습</h3><p>글 속에 숨은 생각을 발견해요.</p><div className="card-bottom"><span>비문학 독해 · 문제 풀이</span><b>시작하기 →</b></div><div className="card-decoration">文</div></button>
              <button className="subject-card english-card" onClick={() => setActive("english")}><div className="card-top"><span className="subject-icon">A</span><span className="card-arrow">↗</span></div><div className="card-tag">VOCABULARY · 영어</div><h3>매일 만나는<br/>새로운 단어</h3><p>듣고, 읽고, 직접 말해봐요.</p><div className="card-bottom"><span>단어 카드 · 발음 · 퀴즈</span><b>시작하기 →</b></div><div className="card-decoration">Aa</div></button>
              <button className="subject-card math-card" onClick={() => setActive("math")}><div className="card-top"><span className="subject-icon">＋</span><span className="card-arrow">↗</span></div><div className="card-tag">MATH · 수학</div><h3>생각하는 힘을<br/>기르는 수학</h3><p>개념부터 응용까지 차근차근.</p><div className="card-bottom"><span>개념 · 응용 · 사고력</span><b>시작하기 →</b></div><div className="card-decoration">÷</div></button>
            </div>
            <div className="lower-grid">
              <section className="panel progress-panel"><div className="panel-title"><div><div className="eyebrow">YOUR PROGRESS</div><h3>나의 학습 현황</h3></div><span className="progress-icon">◔</span></div><div className="progress-row"><div className="progress-number">{done.length}<small>개</small></div><div><b>완료한 학습</b><p>오늘도 한 걸음 나아갔어요.</p></div></div><div className="progress-track"><span style={{width: Math.min(done.length * 25, 100) + "%"}} /></div><div className="progress-foot"><span>학습 완료 {done.length}개</span><span>목표 4개</span></div></section>
              <section className="quote-panel"><div className="quote-mark">“</div><p>배움은 작은 호기심에서<br/>시작되고, 꾸준함으로 자라나요.</p><span>오늘의 한 문장</span><div className="quote-stars">✦　·　✧</div></section>
            </div>
          </>}

          {active === "korean" && <section className="lesson-wrap">
            <div className="eyebrow">KOREAN · READING</div><h1 className="page-title">생각을 키우는 독해 연습</h1><p className="page-desc">글을 천천히 읽고, 중요한 정보를 찾아보세요.</p>
            <div className="lesson-meta"><span>오늘의 비문학</span><span>읽기 약 5분</span><span>문제 2개</span></div>
            <article className="reading-card"><div className="reading-label">생각을 나누는 동물들의 신호</div><h2>말이 없어도 전할 수 있어요</h2>
              <p>사람은 말을 하거나 글을 써서 자신의 생각을 다른 사람에게 전합니다. 그런데 동물들도 여러 가지 방법으로 정보를 주고받는다는 사실을 알고 있나요? 동물들은 소리뿐 아니라 몸짓, 냄새, 빛깔 등을 이용해 서로에게 신호를 보냅니다.</p>
              <p>대표적인 예로 꿀벌의 춤을 들 수 있습니다. 먹이가 있는 곳을 발견한 꿀벌은 벌집으로 돌아와 특별한 움직임을 보여 줍니다. 다른 꿀벌들은 이 움직임을 관찰하고 먹이가 있는 방향과 대략적인 거리를 알아냅니다. 이 춤은 단순한 움직임이 아니라 정보를 전달하는 신호인 셈입니다.</p>
              <p>새들도 소리로 다양한 정보를 전달합니다. 어떤 새는 위험한 동물이 가까이 왔을 때 경고하는 소리를 냅니다. 다른 새들은 그 소리를 듣고 주변을 살피거나 안전한 곳으로 이동합니다. 새의 노래는 짝을 찾거나 자신의 영역을 알리는 데 쓰이기도 합니다.</p>
              <p>개미는 냄새를 이용합니다. 먹이를 찾은 개미는 이동하는 길에 화학 물질을 남길 수 있습니다. 뒤따라오는 개미들은 이 냄새를 따라가 먹이가 있는 곳에 도착합니다. 냄새가 약해지면 길을 찾기 어려워질 수 있기 때문에, 개미들은 상황에 따라 새로운 흔적을 남깁니다.</p>
              <p>이처럼 동물의 의사소통 방법은 살아가는 환경과 몸의 특징에 따라 다릅니다. 물속에 사는 동물은 물속에서 잘 전달되는 신호를 이용하고, 어두운 곳에서 활동하는 동물은 소리나 냄새에 의존하기도 합니다. 각 동물에게 알맞은 신호가 발달한 것입니다.</p>
              <p>동물의 신호를 연구하면 동물들이 어떻게 협력하고 위험을 피하는지 이해할 수 있습니다. 또한 사람의 기술을 발전시키는 데에도 아이디어를 얻을 수 있습니다. 예를 들어 로봇 여러 대가 서로 정보를 주고받으며 움직이는 방법을 연구할 때 동물의 행동을 참고하기도 합니다.</p>
              <p>동물의 의사소통을 살펴보면 정보를 전하는 방법이 꼭 말에만 한정되지 않는다는 점을 알 수 있습니다. 중요한 것은 상대가 신호를 알아차리고 그 의미를 이해하는 것입니다. 자연 속 동물들은 저마다의 방법으로 주변과 연결되어 살아가고 있습니다.</p>
              <div className="reading-note">✦ 핵심어를 찾아보세요: 의사소통 · 신호 · 협력</div>
            </article>
            <div className="quiz-panel"><div className="quiz-head"><div><div className="eyebrow">CHECK YOUR UNDERSTANDING</div><h2>읽은 내용 확인하기</h2></div><span>객관식 · 2문항</span></div>
              {quiz.map((item, i) => <div className="question" key={i}><b className="question-number">Q{i+1}</b><h3>{item.q}</h3><div className="choice-list">{item.choices.map((c, j) => <button key={j} disabled={submitted} className={submitted && j === item.answer ? "choice correct" : answers[i] === j ? "choice selected" : "choice"} onClick={() => setAnswers(a => ({...a, [i]:j}))}><span>{["①","②","③","④"][j]}</span>{c}{submitted && j === item.answer && <b>정답</b>}</button>)}</div>{submitted && <p className="explanation">해설: {item.explain}</p>}</div>)}
              <div className="quiz-actions">{submitted ? <button className="secondary-btn" onClick={resetKorean}>다시 풀기</button> : <button className="primary-btn" disabled={Object.keys(answers).length !== quiz.length} onClick={() => {setSubmitted(true); complete("korean-1");}}>답안 제출하기 →</button>}</div>
              {submitted && <div className="result-line">나의 점수: {quiz.filter((q,i) => answers[i] === q.answer).length} / {quiz.length}개 정답</div>}
            </div>
          </section>}

          {active === "english" && <section className="lesson-wrap">
            <div className="eyebrow">ENGLISH · VOCABULARY</div><h1 className="page-title">매일 만나는 새로운 단어</h1><p className="page-desc">카드를 넘기며 단어의 뜻과 예문을 익혀보세요.</p>
            <div className="english-layout"><div className="vocab-main"><div className="lesson-meta"><span>오늘의 단어 카드</span><span>{wordIndex + 1} / {vocabulary.length}</span></div><button className="flash-card" onClick={() => setFlipped(v => !v)}><span className="flash-hint">{flipped ? "KOREAN MEANING" : "TAP TO FLIP"}</span><strong>{flipped ? currentWord.ko : currentWord.en}</strong><span className="flash-example">{flipped ? currentWord.example : "카드를 눌러 뜻을 확인하세요"}</span><span className="flash-bottom">✧ 배움ON WORD CARD ✧</span></button><div className="flash-controls"><button className="secondary-btn" onClick={() => {setWordIndex(i => (i - 1 + vocabulary.length) % vocabulary.length);setFlipped(false);}}>← 이전</button><button className="sound-btn" onClick={() => speak(currentWord.en)}>🔊 발음 듣기</button><button className="primary-btn" onClick={() => {setWordIndex(i => (i + 1) % vocabulary.length);setFlipped(false);}}>다음 단어 →</button></div></div>
              <aside className="word-side"><div className="panel"><div className="eyebrow">WORD LIST</div><h3>오늘의 단어</h3>{vocabulary.map((w,i)=><button key={w.en} className={wordIndex === i ? "word-row word-active" : "word-row"} onClick={() => {setWordIndex(i);setFlipped(false);}}><span>{String(i+1).padStart(2,"0")}</span><b>{w.en}</b><small>{w.ko}</small></button>)}</div><div className="tip-box">✦ <b>학습 팁</b><p>소리 내어 읽고, 예문 속에서 단어의 쓰임을 확인해 보세요.</p></div></aside></div>
            <div className="quiz-panel vocab-test"><div className="eyebrow">QUICK PRACTICE</div><h2>단어 시험 연습</h2><p>영어 단어와 우리말 뜻을 연결해 보세요.</p><div className="direction-tabs"><button className={direction === "enko" ? "tab-active" : ""} onClick={() => setDirection("enko")}>영어 → 한국어</button><button className={direction === "koen" ? "tab-active" : ""} onClick={() => setDirection("koen")}>한국어 → 영어</button></div><div className="test-word">{direction === "enko" ? currentWord.en : currentWord.ko}</div><div className="test-answer">{direction === "enko" ? currentWord.ko : currentWord.en}</div><button className="secondary-btn" onClick={() => setFlipped(v => !v)}>{flipped ? "정답 가리기" : "정답 확인하기"}</button></div>
          </section>}

          {active === "math" && <section className="lesson-wrap">
            <div className="eyebrow">MATH · THINKING</div><h1 className="page-title">생각하는 힘을 기르는 수학</h1><p className="page-desc">조건을 읽고, 나만의 풀이 방법을 찾아보세요.</p>
            <div className="math-top-grid"><div className="math-feature"><div className="eyebrow">TODAY'S CHALLENGE</div><h2>수학은 생각하는 과정이에요.</h2><p>그림과 식을 연결하고, 왜 그런지 설명해 보는 습관을 길러요.</p><div className="math-shapes"><div className="shape-circle">½</div><div className="shape-square">×</div><div className="shape-triangle">△</div></div></div><div className="panel timer-panel"><div className="eyebrow">FOCUS TIMER</div><h3>집중 학습 타이머</h3><div className="timer">{timeText}</div><div className="timer-actions"><button className="primary-btn" onClick={() => setRunning(v => !v)}>{running ? "잠시 멈춤" : "시작하기"}</button><button className="secondary-btn" onClick={() => {setRunning(false);setSeconds(600);}}>초기화</button></div><small>10분 동안 문제에 집중해 봐요.</small></div></div>
            <div className="quiz-panel math-quiz"><div className="quiz-head"><div><div className="eyebrow">PRACTICE · FRACTIONS</div><h2>오늘의 수학 문제</h2></div><span>응용 문제</span></div><div className="math-problem"><div className="problem-illustration"><div className="book-stack"><span>과학</span><span>역사</span><span>수학</span><span>과학</span></div><small>어린이 도서 240권</small></div><div><b>Q1. 분수의 활용</b><p>{mathQuestions[0].q}</p></div></div><div className="answer-input"><input value={mathAnswer} onChange={e => {setMathAnswer(e.target.value);setMathSubmitted(false);}} inputMode="numeric" placeholder="정답을 숫자로 입력하세요" aria-label="수학 정답"/><span>권</span></div><div className="quiz-actions"><button className="primary-btn" onClick={() => {setMathSubmitted(true);complete("math-1");}} disabled={!mathAnswer.trim()}>정답 확인하기 →</button></div>{mathSubmitted && <div className={mathAnswer.trim() === mathQuestions[0].answer ? "feedback good" : "feedback"}>{mathAnswer.trim() === mathQuestions[0].answer ? "정답이에요! 훌륭해요." : "다시 생각해 보세요. 정답은 90입니다."}<p>{mathQuestions[0].explain}</p></div>}</div>
            <div className="panel extra-problem"><div><div className="eyebrow">ONE MORE</div><h3>한 문제 더 도전할까요?</h3><p>{mathQuestions[1].q}</p></div><span className="extra-number">02</span></div>
          </section>}

          {saved && <div className="toast" role="status">학습 완료 기록은 이 기기에 저장돼요. 현재 완료한 학습: {done.length}개</div>}
          <footer className="footer"><span>© 2026 배움ON</span><span>매일의 배움이 내일의 자신감으로</span><span>무료 학습 공간 · 회원가입 없음</span></footer>
        </div>
      </section>
    </main>
  );
}