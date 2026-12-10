"use client";

import { useState } from "react";

export default function PrivacyPage() {
  const [message, setMessage] = useState("");
  function clearLearningData() {
    if (!window.confirm("이 브라우저에 저장된 배움ON 학습 기록을 모두 삭제할까요? 삭제한 기록은 복구할 수 없습니다.")) return;
    ["baeeumon-completed","baeeumon-korean-history-v1","baeeumon-english-history-v1","baeeumon-math-history-v1"].forEach((key) => localStorage.removeItem(key));
    window.dispatchEvent(new Event("baeeumon-completed"));
    setMessage("이 브라우저에 저장된 배움ON 학습 기록을 삭제했습니다.");
  }
  return (
    <main className="privacy-page">
      <a href="/" className="privacy-back">← 배움ON 홈으로</a>
      <span className="eyebrow">PRIVACY</span>
      <h1>개인정보 및 학습 기록 안내</h1>
      <p className="privacy-lead">배움ON은 회원가입 없이 이용하는 무료 학습 사이트입니다.</p>
      <section>
        <h2>1. 수집하는 정보</h2>
        <p>배움ON은 이름, 이메일, 전화번호, 학교 등 이용자를 직접 식별하는 정보를 입력받지 않습니다. 별도의 계정이나 서버 기반 학습 기록을 운영하지 않습니다.</p>
      </section>
      <section>
        <h2>2. 학습 기록 저장</h2>
        <p>국어·영어·수학 학습 결과와 완료 횟수는 학습 진행 상황을 보여 주기 위해 현재 이용 중인 브라우저의 저장 공간(localStorage)에 저장됩니다. 기록은 다른 브라우저나 기기와 자동으로 공유·동기화되지 않습니다.</p>
      </section>
      <section>
        <h2>3. 음성 기능</h2>
        <p>영어 단어 발음은 이용 기기와 브라우저가 제공하는 음성 합성 기능을 사용합니다. 발음이 재생되지 않는 경우 브라우저 또는 기기의 음성 지원 여부를 확인해 주세요.</p>
      </section>
      <section>
        <h2>4. 기록 삭제</h2>
        <p>아래 버튼을 누르면 현재 브라우저에 저장된 배움ON의 학습 기록과 완료 횟수를 삭제할 수 있습니다. 브라우저의 사이트 데이터 삭제 기능을 이용해도 기록이 사라질 수 있습니다.</p>
        <button className="primary privacy-delete" onClick={clearLearningData}>이 브라우저의 학습 기록 모두 삭제</button>
        {message ? <p className="privacy-message" role="status">{message}</p> : null}
      </section>
      <section>
        <h2>5. 안내</h2>
        <p>학습 콘텐츠는 미리 제작된 문제와 해설로 구성되어 있으며, 자동 생성형 AI 튜터는 제공하지 않습니다. 이 안내는 사이트의 현재 동작을 설명합니다.</p>
      </section>
      <p className="privacy-updated">마지막 수정: 2026년 12월</p>
    </main>
  );
}
