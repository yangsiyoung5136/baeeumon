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

export default function Home() {
  const [active, setActive] = useState<Subject>("전체");
  const [started, setStarted] = useState(false);
  const [answer, setAnswer] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setCompleted(Number(localStorage.getItem("baeeumon-completed") || "0"));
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
      </section>
    </main>
  );
}
