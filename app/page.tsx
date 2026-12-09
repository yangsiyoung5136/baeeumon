"use client";

import { useEffect, useState } from "react";

type Subject = "전체" | "국어" | "영어" | "수학";

const lessons = [
  { subject: "국어", title: "도시의 나무는 왜 필요할까?", detail: "비문학 독해 · 환경과 생태", level: "보통", time: "15분", icon: "▤", color: "mint" },
  { subject: "영어", title: "오늘의 필수 단어 10개", detail: "단어 카드 · 발음 연습", level: "기초", time: "10분", icon: "A", color: "blue" },
  { subject: "수학", title: "분수의 나눗셈 응용", detail: "개념 확인 · 문제 풀이", level: "도전", time: "20분", icon: "÷", color: "peach" },
] as const;

const questions = [
  {
    q: "글의 중심 생각을 가장 잘 나타낸 것은 무엇일까요?",
    choices: ["도시에는 건물이 많아야 한다.", "도시의 나무는 환경과 사람의 삶에 도움을 준다.", "나무는 관리하기 어려우므로 없애야 한다.", "도시의 기온은 계절과 관계가 없다."],
    answer: 1,
    explain: "나무가 그늘을 만들고 공기를 정화하며 여러 생물의 보금자리가 된다는 내용이 글의 중심입니다."
  },
  {
    q: "다음 중 3/4 ÷ 1/2의 값은 무엇일까요?",
    choices: ["3/8", "1", "1과 1/2", "2"],
    answer: 2,
    explain: "분수의 나눗셈은 나누는 수를 뒤집어 곱합니다. 3/4 × 2/1 = 6/4 = 1과 1/2입니다."
  }
];


const koreanQuestions = [
  { q: "글에서 도시의 나무가 하는 역할로 알맞지 않은 것은 무엇인가요?", choices: ["그늘을 만들어 준다.", "공기를 깨끗하게 하는 데 도움을 준다.", "여러 생물의 보금자리가 된다.", "도시의 모든 교통 문제를 해결한다."], answer: 3, explain: "글에서는 나무가 그늘을 만들고 공기를 정화하며 생물의 보금자리가 된다고 했어요. 교통 문제를 모두 해결한다는 내용은 나오지 않습니다." },
  { q: "나무가 많은 곳이 주변보다 시원할 수 있는 까닭은 무엇인가요?", choices: ["나무가 햇빛을 가리고 잎에서 수분을 내보내기 때문에", "나무가 자동차의 속도를 늦추기 때문에", "나무가 비를 전혀 내리지 않게 하기 때문에", "나무가 땅속의 열을 모두 없애기 때문에"], answer: 0, explain: "나뭇잎은 햇빛을 가려 그늘을 만들고, 잎에서 물이 수증기로 바뀌는 과정도 주변을 시원하게 하는 데 도움을 줍니다." },
  { q: "글의 내용으로 보아 도시의 나무가 줄어들면 생길 수 있는 일은 무엇인가요?", choices: ["새와 곤충이 머물 곳이 더 많아진다.", "여름철 그늘이 줄어들 수 있다.", "공기가 저절로 깨끗해진다.", "도시의 모든 생물이 사라진다."], answer: 1, explain: "나무가 줄어들면 나무가 만들어 주던 그늘도 줄어들 수 있어요. 다만 모든 생물이 사라진다고 단정할 수는 없습니다." },
  { q: "글쓴이가 이 글을 쓴 목적으로 가장 알맞은 것은 무엇인가요?", choices: ["나무의 종류를 이름순으로 소개하려고", "도시의 나무가 주는 이점을 설명하고 잘 가꾸자고 알리려고", "나무를 베는 방법을 안내하려고", "도시 건물의 높이를 비교하려고"], answer: 1, explain: "글은 도시의 나무가 사람과 생물, 환경에 주는 여러 이점을 설명하고 나무를 잘 가꾸는 일이 중요하다는 점을 전합니다." },
  { q: "글의 내용과 일치하는 것은 무엇인가요?", choices: ["도시의 나무는 사람에게만 도움이 된다.", "나무는 공기와 생태계에 아무런 영향을 주지 않는다.", "가로수와 공원의 나무는 도시 환경을 더 쾌적하게 만드는 데 도움을 준다.", "나무는 심은 뒤 돌보지 않아도 항상 건강하게 자란다."], answer: 2, explain: "가로수와 공원의 나무는 그늘과 깨끗한 공기를 제공하고 생물의 서식 공간이 되어 도시 환경을 쾌적하게 합니다." }
];

function KoreanLearningRoom() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [finished, setFinished] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const current = koreanQuestions[index];
  const score = answers.reduce<number>((total: number, value: number | null, i: number) => total + (value !== null && value === koreanQuestions[i].answer ? 1 : 0), 0);

  function submitAnswer() {
    if (selected === null) return;
    setAnswers((prev) => { const next = [...prev]; next[index] = selected; return next; });
    setChecked(true);
  }
  function nextQuestion() {
    if (index === koreanQuestions.length - 1) {
      setFinished(true);
      if (!recorded) {
        const total = Number(localStorage.getItem("baeeumon-completed") || "0") + 1;
        localStorage.setItem("baeeumon-completed", String(total));
        window.dispatchEvent(new Event("baeeumon-completed"));
        setRecorded(true);
      }
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
    setChecked(false);
  }
  function retry() {
    setIndex(0); setSelected(null); setChecked(false); setAnswers([]); setFinished(false); setRecorded(false);
  }

  return (
    <div className="korean-room">
      <div className="room-heading">
        <div><span className="eyebrow">KOREAN READING</span><h2>국어 학습실</h2><p>글을 읽고 생각하며, 나만의 독해력을 키워 봐요.</p></div>
        <span className="room-level">초등 6학년 · 기본</span>
      </div>
      <section className="reading-card">
        <div className="reading-title"><span className="reading-icon">▤</span><div><span className="eyebrow">오늘의 비문학 읽기</span><h3>도시의 나무는 왜 필요할까?</h3></div></div>
        <div className="passage">
          <p>도시에는 높은 건물과 넓은 도로가 많습니다. 편리한 생활을 할 수 있지만, 여름에는 아스팔트와 건물이 햇빛을 받아 주변이 무척 더워지기도 합니다. 이때 가로수와 공원의 나무는 도시를 쾌적하게 만드는 중요한 역할을 합니다.</p>
          <p>나무는 넓은 잎으로 햇빛을 가려 그늘을 만들어 줍니다. 또 잎에서는 물이 수증기로 바뀌어 공기 중으로 나가는데, 이 과정은 주변의 열을 낮추는 데 도움을 줍니다. 나무는 먼지를 붙잡고 공기를 깨끗하게 하는 데에도 보탬이 됩니다. 새와 곤충에게는 먹이와 쉴 곳을 제공하는 보금자리가 되기도 합니다.</p>
          <p>하지만 도로를 넓히거나 건물을 짓는 과정에서 도시의 나무가 줄어들 수 있습니다. 나무가 사라지면 그늘이 줄고, 동물이 살아갈 공간도 좁아질 수 있습니다. 나무를 심는 것뿐 아니라 잘 자라도록 돌보는 일도 중요합니다. 우리 주변의 나무를 아끼고 가꾸는 작은 실천이 더 살기 좋은 도시를 만드는 데 도움이 됩니다.</p>
        </div>
      </section>
      <section className="quiz-card">
        <div className="quiz-top"><div><span className="eyebrow">COMPREHENSION QUIZ</span><h3>읽은 내용을 확인해 봐요</h3></div><span className="quiz-count">{finished ? "학습 완료" : (index + 1) + " / " + koreanQuestions.length + " 문제"}</span></div>
        <div className="progress-track"><div className="progress-fill" style={{ width: (finished ? 100 : ((index + 1) / koreanQuestions.length) * 100) + "%" }} /></div>
        {finished ? (
          <div className="result-panel"><div className="result-mark">✓</div><h3>국어 학습을 마쳤어요!</h3><p>5문제 중 <strong>{score}문제</strong>를 맞혔어요.</p><div className="result-score">{Math.round(score / koreanQuestions.length * 100)}<small>점</small></div><p className="result-tip">{score === 5 ? "모든 문제를 맞혔어요. 글의 내용을 꼼꼼하게 이해했네요!" : "틀린 문제의 해설을 다시 읽고 한 번 더 도전해 보세요."}</p><button className="primary" onClick={retry}>다시 풀기</button></div>
        ) : (
          <>
            <div className="question-label">문제 {index + 1}</div><h4 className="korean-question">{current.q}</h4>
            <div className="korean-choices">{current.choices.map((choice, i) => <button key={choice} disabled={checked} className={"korean-choice" + (selected === i ? " selected" : "") + (checked && i === current.answer ? " correct" : "") + (checked && selected === i && selected !== current.answer ? " incorrect" : "")} onClick={() => setSelected(i)}><span>{i + 1}</span>{choice}{checked && i === current.answer ? <b>정답</b> : null}</button>)}</div>
            {checked ? <div className={"answer-explanation " + (selected === current.answer ? "right" : "wrong")}><strong>{selected === current.answer ? "정답이에요!" : "아쉽지만 다시 배워 봐요."}</strong><p>{current.explain}</p><button className="primary" onClick={nextQuestion}>{index === koreanQuestions.length - 1 ? "결과 확인하기" : "다음 문제"} <span>→</span></button></div> : <button className="primary korean-submit" disabled={selected === null} onClick={submitAnswer}>정답 확인하기</button>}
          </>
        )}
      </section>
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState<Subject>("전체");
  const [started, setStarted] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const syncCompleted = () => setCompleted(Number(localStorage.getItem("baeeumon-completed") || "0"));
    syncCompleted();
    window.addEventListener("baeeumon-completed", syncCompleted);
    return () => window.removeEventListener("baeeumon-completed", syncCompleted);
  }, []);

  const visibleLessons = active === "전체" ? lessons : lessons.filter((item) => item.subject === active);
  const currentQuestion = active === "수학" ? questions[1] : questions[0];

  function resetLesson() {
    setStarted(false);
    setAnswer(null);
    setDone(false);
    setSaved(false);
  }

  function finishLesson() {
    if (answer === null) return;
    setDone(true);
    if (!saved) {
      const next = completed + 1;
      setCompleted(next);
      localStorage.setItem("baeeumon-completed", String(next));
      setSaved(true);
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="배움ON 홈">
          <span className="brand-mark">온</span>
          <span>배움<span className="brand-on">ON</span><small>나의 배움이 켜지는 곳</small></span>
        </a>
        <div className="nav-label">학습 메뉴</div>
        <button className={active === "전체" ? "nav-item selected" : "nav-item"} onClick={() => { setActive("전체"); resetLesson(); }}><span>⌂</span> 학습 홈</button>
        <button className={active === "국어" ? "nav-item selected" : "nav-item"} onClick={() => { setActive("국어"); resetLesson(); }}><span>▤</span> 국어 학습</button>
        <button className={active === "영어" ? "nav-item selected" : "nav-item"} onClick={() => { setActive("영어"); resetLesson(); }}><span>A</span> 영어 학습</button>
        <button className={active === "수학" ? "nav-item selected" : "nav-item"} onClick={() => { setActive("수학"); resetLesson(); }}><span>＋</span> 수학 학습</button>
        <div className="sidebar-bottom"><div className="leaf">✳</div><strong>오늘도 한 걸음!</strong><p>작은 공부가 모여<br />큰 실력이 돼요.</p></div>
      </aside>

      <section className="main">
        <header className="topbar">
          <div><span className="eyebrow">MY LEARNING SPACE</span><h1>나의 학습 공간</h1></div>
          <div className="top-date">초등 6학년 <span className="avatar">학</span></div>
        </header>

        {active === "국어" ? <KoreanLearningRoom /> : <>
        <section className="welcome">
          <div>
            <span className="welcome-tag">오늘의 배움</span>
            <h2>반가워요! 오늘도<br />즐겁게 배워볼까요?</h2>
            <p>조금씩 꾸준히, 나만의 속도로 성장해요.</p>
            <button className="primary" onClick={() => { setActive("전체"); setStarted(true); setDone(false); setAnswer(null); }}>오늘의 학습 시작하기 <span>→</span></button>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <div className="sun" /><div className="book book-back" /><div className="book book-front"><span>배움</span><b>ON</b></div>
            <div className="spark s1">✦</div><div className="spark s2">✧</div>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card"><span className="stat-icon mint-bg">✓</span><div><small>완료한 학습</small><strong>{completed}<em>회</em></strong></div></div>
          <div className="stat-card"><span className="stat-icon blue-bg">◷</span><div><small>오늘의 목표</small><strong>3<em>과목</em></strong></div></div>
          <div className="stat-card"><span className="stat-icon peach-bg">✦</span><div><small>학습 응원</small><strong>꾸준함<em>이 최고!</em></strong></div></div>
        </section>

        <section className="section-head">
          <div><span className="eyebrow">CHOOSE YOUR SUBJECT</span><h2>무엇을 공부할까요?</h2></div>
          <div className="filters">
            {(["전체", "국어", "영어", "수학"] as Subject[]).map((item) => <button key={item} className={active === item ? "filter active" : "filter"} onClick={() => { setActive(item); resetLesson(); }}>{item}</button>)}
          </div>
        </section>

        <section className="lesson-grid">
          {visibleLessons.map((item) => (
            <article className="lesson-card" key={item.subject}>
              <div className="lesson-top"><span className={"subject-icon " + item.color}>{item.icon}</span><span className="level">{item.level}</span></div>
              <div className="lesson-subject">{item.subject} 학습</div>
              <h3>{item.title}</h3><p>{item.detail}</p>
              <div className="lesson-foot"><span>◷ {item.time}</span><button onClick={() => { setActive(item.subject); setStarted(true); setDone(false); setAnswer(null); setSaved(false); document.getElementById("practice")?.scrollIntoView({ behavior: "smooth" }); }}>학습하기 <b>→</b></button></div>
            </article>
          ))}
        </section>

        <section className="practice" id="practice">
          <div className="practice-heading"><div><span className="eyebrow">QUICK PRACTICE</span><h2>오늘의 맛보기 문제</h2></div><span className="sample-label">샘플 학습</span></div>
          {!started ? (
            <div className="practice-empty"><span>✎</span><div><strong>짧은 문제로 실력을 확인해 봐요.</strong><p>위에서 학습하기를 누르면 문제 풀이가 시작돼요.</p></div></div>
          ) : (
            <div className="question-box">
              <div className="question-meta"><span>{active === "수학" ? "수학" : "국어"} · 확인 문제</span><span>1 / 1</span></div>
              <h3>{currentQuestion.q}</h3>
              <div className="choices">{currentQuestion.choices.map((choice, index) => <button key={choice} className={answer === index ? "choice chosen" : "choice"} onClick={() => { setAnswer(index); setDone(false); }}><span>{index + 1}</span>{choice}</button>)}</div>
              {!done ? <button className="primary submit" disabled={answer === null} onClick={finishLesson}>답안 제출하기</button> : (
                <div className="feedback"><strong>{answer === currentQuestion.answer ? "정답이에요! 잘했어요." : "괜찮아요. 해설을 확인해 봐요."}</strong><p>{currentQuestion.explain}</p><button onClick={resetLesson}>다시 풀기</button></div>
              )}
            </div>
          )}
        </section>
        <footer>배움ON <span>·</span> 매일 한 걸음, 스스로 배우는 힘 <span className="footer-note">학습 기록은 현재 사용 중인 브라우저에 저장됩니다.</span></footer>
        </>}
      </section>
    </main>
  );
}
