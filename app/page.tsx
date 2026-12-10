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


type KoreanQuestion = { q: string; choices: string[]; answer: number; explain: string };
type KoreanLesson = { id: string; category: string; title: string; paragraphs: string[]; questions: KoreanQuestion[] };

const koreanLessons: KoreanLesson[] = [
  {
    id: "environment", category: "환경", title: "도시의 나무는 왜 필요할까?",
    paragraphs: [
      "도시에는 높은 건물과 넓은 도로가 많습니다. 편리한 생활을 할 수 있지만, 여름에는 아스팔트와 건물이 햇빛을 받아 주변이 무척 더워지기도 합니다. 이때 가로수와 공원의 나무는 도시를 쾌적하게 만드는 중요한 역할을 합니다.",
      "나무는 넓은 잎으로 햇빛을 가려 그늘을 만들어 줍니다. 또 잎에서는 물이 수증기로 바뀌어 공기 중으로 나가는데, 이 과정은 주변의 열을 낮추는 데 도움을 줍니다. 나무는 먼지를 붙잡고 공기를 깨끗하게 하는 데에도 보탬이 됩니다. 새와 곤충에게는 먹이와 쉴 곳을 제공하는 보금자리가 되기도 합니다.",
      "하지만 도로를 넓히거나 건물을 짓는 과정에서 도시의 나무가 줄어들 수 있습니다. 나무가 사라지면 그늘이 줄고, 동물이 살아갈 공간도 좁아질 수 있습니다. 나무를 심는 것뿐 아니라 잘 자라도록 돌보는 일도 중요합니다. 우리 주변의 나무를 아끼고 가꾸는 작은 실천이 더 살기 좋은 도시를 만드는 데 도움이 됩니다."
    ],
    questions: [
      {q:"글에서 도시의 나무가 하는 역할로 알맞지 않은 것은 무엇인가요?",choices:["그늘을 만들어 준다.","공기를 깨끗하게 하는 데 도움을 준다.","여러 생물의 보금자리가 된다.","도시의 모든 교통 문제를 해결한다."],answer:3,explain:"나무는 그늘과 깨끗한 공기, 생물의 보금자리를 제공하지만 교통 문제를 모두 해결하지는 않습니다."},
      {q:"나무가 많은 곳이 주변보다 시원할 수 있는 까닭은 무엇인가요?",choices:["햇빛을 가리고 잎에서 수분을 내보내기 때문에","자동차의 속도를 늦추기 때문에","비가 전혀 내리지 않게 하기 때문에","땅속의 열을 모두 없애기 때문에"],answer:0,explain:"나뭇잎은 햇빛을 가리고, 잎에서 물이 수증기로 바뀌는 과정은 주변을 시원하게 하는 데 도움을 줍니다."},
      {q:"도시의 나무가 줄어들면 생길 수 있는 일은 무엇인가요?",choices:["새와 곤충의 보금자리가 늘어난다.","여름철 그늘이 줄어들 수 있다.","공기가 저절로 깨끗해진다.","모든 생물이 사라진다."],answer:1,explain:"나무가 줄어들면 나무가 만들어 주던 그늘과 동물의 서식 공간도 줄어들 수 있습니다."},
      {q:"글쓴이가 이 글을 쓴 목적으로 가장 알맞은 것은 무엇인가요?",choices:["나무의 종류를 이름순으로 소개하려고","도시 나무의 이점을 설명하고 잘 가꾸자고 알리려고","나무를 베는 방법을 안내하려고","건물의 높이를 비교하려고"],answer:1,explain:"글은 도시 나무가 환경과 사람에게 주는 이점을 설명하고 나무를 돌보는 일이 중요하다고 말합니다."},
      {q:"글의 내용과 일치하는 것은 무엇인가요?",choices:["도시의 나무는 사람에게만 도움이 된다.","나무는 생태계에 영향을 주지 않는다.","가로수와 공원의 나무는 도시를 쾌적하게 만드는 데 도움을 준다.","나무는 심은 뒤 돌보지 않아도 항상 건강하다."],answer:2,explain:"가로수와 공원의 나무는 그늘, 공기 정화, 생물의 서식 공간을 제공해 도시 환경에 도움을 줍니다."}
    ]
  },
  {
    id: "science", category: "과학", title: "구름은 어떻게 비가 될까?",
    paragraphs: [
      "하늘에 떠 있는 구름은 작고 가벼운 물방울이나 얼음 알갱이로 이루어져 있습니다. 햇빛을 받은 강과 바다, 땅의 물은 수증기가 되어 공기 중으로 올라갑니다. 눈에 보이지 않는 수증기가 높은 곳에서 차가운 공기를 만나면 작은 물방울로 변하기 시작합니다.",
      "작은 물방울들은 공기 중의 먼지 같은 아주 작은 알갱이에 달라붙어 구름을 만듭니다. 구름 속에서 물방울이 서로 부딪치고 합쳐지면 점점 커지고 무거워집니다. 물방울이 공기 중에 떠 있기 어려울 만큼 무거워지면 땅으로 떨어지는데, 이것이 비입니다. 기온이 매우 낮으면 눈이나 얼음 알갱이로 내릴 수도 있습니다.",
      "비는 땅과 강, 식물에 물을 공급해 생물이 살아가는 데 꼭 필요합니다. 비가 내린 뒤 물은 강을 따라 바다로 흘러가거나 땅속으로 스며듭니다. 그리고 햇빛을 받아 다시 수증기가 되기도 합니다. 이처럼 물은 여러 상태와 장소를 오가며 계속 순환합니다."
    ],
    questions: [
      {q:"물의 수증기가 작은 물방울로 변하는 과정은 무엇인가요?",choices:["증발","응결","녹음","얼음"],answer:1,explain:"수증기가 차가워져 작은 물방울로 바뀌는 현상을 응결이라고 합니다."},
      {q:"구름을 이루는 것은 무엇인가요?",choices:["큰 바위 조각","연기만 모인 것","작은 물방울이나 얼음 알갱이","햇빛 조각"],answer:2,explain:"구름은 공기 중에 떠 있는 아주 작은 물방울이나 얼음 알갱이로 이루어져 있습니다."},
      {q:"구름 속 물방울이 땅으로 떨어지는 까닭은 무엇인가요?",choices:["서로 합쳐져 커지고 무거워지기 때문에","햇빛을 모두 흡수하기 때문에","바람이 완전히 멈추기 때문에","구름의 색이 어두워지기 때문에"],answer:0,explain:"물방울이 서로 합쳐져 커지고 무거워지면 공기 중에 떠 있기 어려워져 떨어집니다."},
      {q:"글의 중심 내용으로 가장 알맞은 것은 무엇인가요?",choices:["구름의 색깔이 바뀌는 이유","물의 순환과 비가 만들어지는 과정","바람의 세기를 재는 방법","눈이 쌓이는 장소의 특징"],answer:1,explain:"글은 물이 수증기와 구름, 비가 되어 순환하는 과정을 설명합니다."},
      {q:"글의 내용으로 보아 비가 중요한 까닭은 무엇인가요?",choices:["건물을 높게 만들기 때문에","모든 바람을 멈추기 때문에","생물에게 필요한 물을 공급하기 때문에","바닷물을 없애기 때문에"],answer:2,explain:"비는 땅과 강, 식물에 물을 공급해 생물이 살아가는 데 도움을 줍니다."}
    ]
  },
  {
    id: "society", category: "사회", title: "우리 동네 도서관의 역할",
    paragraphs: [
      "도서관은 책을 빌려 읽는 곳으로 잘 알려져 있습니다. 하지만 오늘날의 도서관은 책을 보관하는 일만 하지 않습니다. 어린이와 어른이 함께 배우고, 필요한 정보를 찾고, 이웃과 만나는 지역 사회의 공간으로도 활용됩니다.",
      "도서관에서는 책 읽기 모임이나 글쓰기 수업, 과학 체험 같은 프로그램을 열기도 합니다. 인터넷을 이용하기 어려운 사람에게 컴퓨터와 정보를 찾을 기회를 제공하는 곳도 있습니다. 조용히 공부할 자리나 여러 사람이 함께 이야기할 수 있는 공간을 마련해 주민들의 다양한 필요를 돕습니다.",
      "모든 주민이 도서관을 편리하게 이용하려면 몇 가지를 함께 생각해야 합니다. 어린이와 어르신도 쉽게 오갈 수 있는 위치인지, 필요한 책과 자료가 골고루 있는지 살펴야 합니다. 주민들이 의견을 나누고 도서관 운영에 참여한다면 더 많은 사람이 만족하는 공간으로 발전할 수 있습니다."
    ],
    questions: [
      {q:"오늘날 도서관의 역할로 알맞지 않은 것은 무엇인가요?",choices:["책을 빌려 준다.","배움 프로그램을 운영한다.","주민이 정보를 찾도록 돕는다.","주민의 모든 고민을 대신 해결한다."],answer:3,explain:"도서관은 다양한 정보와 배움의 기회를 제공하지만 주민의 모든 고민을 대신 해결하지는 않습니다."},
      {q:"도서관에서 열 수 있는 프로그램으로 글에 나온 것은 무엇인가요?",choices:["자동차 운전 시험","글쓰기 수업","비행기 조종 훈련","건물 설계 대회"],answer:1,explain:"글에는 책 읽기 모임, 글쓰기 수업, 과학 체험 등이 예로 제시되어 있습니다."},
      {q:"주민들이 도서관 운영에 의견을 내면 좋은 점은 무엇인가요?",choices:["도서관을 이용하는 사람이 줄어든다.","도서관이 주민의 필요에 더 잘 맞게 발전할 수 있다.","책을 모두 없앨 수 있다.","도서관이 다른 지역으로 옮겨 간다."],answer:1,explain:"주민의 의견을 반영하면 다양한 이용자의 필요를 더 잘 살필 수 있습니다."},
      {q:"이 글의 중심 생각은 무엇인가요?",choices:["도서관은 책을 보관하는 창고일 뿐이다.","도서관은 지역 주민의 배움과 정보 이용을 돕는 공간이다.","도서관에서는 어린이만 활동할 수 있다.","도서관에는 프로그램이 필요하지 않다."],answer:1,explain:"글은 도서관이 책 대출뿐 아니라 배움과 정보, 만남의 공간 역할을 한다고 설명합니다."},
      {q:"도서관을 더 편리하게 만들기 위해 살펴볼 점으로 알맞은 것은 무엇인가요?",choices:["이용하기 쉬운 위치와 자료가 마련되어 있는지","건물의 색깔만 화려한지","책을 빌리는 시간을 없앨 수 있는지","주민의 의견을 듣지 않는지"],answer:0,explain:"위치와 자료의 다양성은 여러 주민이 도서관을 편리하게 이용하는 데 중요한 요소입니다."}
    ]
  },
  {
    id: "history", category: "역사", title: "옛날 사람들은 시간을 어떻게 알았을까?",
    paragraphs: [
      "오늘날 사람들은 시계나 휴대전화로 시간을 쉽게 확인합니다. 하지만 시계가 널리 쓰이기 전에는 해와 달의 움직임, 자연의 변화를 살펴 시간을 짐작했습니다. 해가 뜨고 지는 모습은 하루의 흐름을 알려 주는 중요한 기준이었습니다.",
      "사람들은 해시계를 만들어 그림자의 위치와 길이로 시간을 알아보았습니다. 해시계는 햇빛이 있어야 사용할 수 있다는 한계가 있었습니다. 그래서 밤이나 흐린 날에도 시간을 알 수 있도록 물시계와 같은 도구도 사용했습니다. 물시계는 물이 일정하게 흐르거나 차오르는 모습을 이용했습니다.",
      "시간을 재는 도구는 사람들이 생활하고 약속을 정하는 방식을 바꾸었습니다. 관청에서는 일을 처리하는 시간을 정하고, 사람들은 모임이나 이동 시간을 맞출 수 있었습니다. 시대와 지역에 따라 사용한 시계는 달랐지만, 더 정확하게 시간을 알고 싶어 하는 필요가 새로운 도구의 발달로 이어졌습니다."
    ],
    questions: [
      {q:"시계가 널리 쓰이기 전 사람들이 시간을 짐작하는 데 이용한 것은 무엇인가요?",choices:["해와 달의 움직임","텔레비전 방송","자동차의 속도","전깃불의 밝기"],answer:0,explain:"사람들은 해와 달의 움직임, 자연의 변화를 살펴 시간의 흐름을 짐작했습니다."},
      {q:"해시계가 가진 한계는 무엇인가요?",choices:["물을 계속 넣어야 한다.","햇빛이 있어야 사용할 수 있다.","밤에 그림자가 너무 길어진다.","소리를 내지 못한다."],answer:1,explain:"해시계는 햇빛으로 생기는 그림자를 이용하므로 밤이나 흐린 날에는 사용하기 어렵습니다."},
      {q:"물시계는 무엇을 이용해 시간을 알아보았나요?",choices:["바람의 방향","별의 색깔","물이 흐르거나 차오르는 모습","나무의 나이테"],answer:2,explain:"물시계는 물이 일정하게 흐르거나 차오르는 모습을 이용한 시간 측정 도구입니다."},
      {q:"글의 중심 내용으로 가장 알맞은 것은 무엇인가요?",choices:["옛날의 시간 측정 도구와 그 발달","오늘날 휴대전화의 종류","계절마다 달라지는 별자리","농사를 짓는 여러 방법"],answer:0,explain:"글은 자연의 움직임을 살피던 때부터 해시계와 물시계를 사용하기까지의 흐름을 설명합니다."},
      {q:"시간 측정 도구가 발달하면서 생긴 변화로 알맞은 것은 무엇인가요?",choices:["사람들이 약속을 정하기 어려워졌다.","사람들이 생활과 일의 시간을 맞추기 쉬워졌다.","하루의 길이가 짧아졌다.","해와 달이 움직이지 않게 되었다."],answer:1,explain:"시간을 더 잘 알게 되면서 사람들은 일과 모임, 이동 시간을 맞추기 쉬워졌습니다."}
    ]
  },
  {
    id: "technology", category: "기술", title: "재활용품은 어떻게 새 물건이 될까?",
    paragraphs: [
      "우리가 사용하고 버리는 물건 중에는 다시 자원으로 활용할 수 있는 것이 많습니다. 종이, 유리병, 금속 캔, 일부 플라스틱은 종류에 맞게 모아 처리하면 새로운 물건을 만드는 재료가 될 수 있습니다. 이렇게 자원을 다시 사용하는 과정을 재활용이라고 합니다.",
      "재활용품은 먼저 종류별로 나누어 모읍니다. 그다음 이물질을 제거하고 재료의 특성에 맞게 잘게 부수거나 녹이는 등 여러 과정을 거칩니다. 예를 들어 폐지는 물에 풀어 섬유를 분리한 뒤 새로운 종이를 만드는 데 사용할 수 있습니다. 유리병은 색과 종류에 따라 분류한 다음 녹여 새 유리 제품으로 만들기도 합니다.",
      "재활용은 새로운 자원을 얻기 위해 필요한 에너지와 쓰레기의 양을 줄이는 데 도움을 줄 수 있습니다. 하지만 모든 물건을 무조건 재활용할 수 있는 것은 아닙니다. 음식물이 묻거나 여러 재료가 섞인 물건은 처리하기 어려울 수 있습니다. 물건을 올바르게 분리배출하고, 처음부터 불필요한 쓰레기를 줄이는 습관도 중요합니다."
    ],
    questions: [
      {q:"재활용의 뜻으로 가장 알맞은 것은 무엇인가요?",choices:["사용한 물건을 모두 땅에 묻는 것","자원을 다시 활용해 새 물건을 만드는 것","새 물건만 계속 사는 것","쓰레기를 종류와 관계없이 섞는 것"],answer:1,explain:"재활용은 사용한 자원을 다시 활용해 새로운 물건이나 재료로 만드는 과정입니다."},
      {q:"재활용품을 처리하기 전에 먼저 하는 일은 무엇인가요?",choices:["종류별로 나누어 모으기","모두 물에 녹이기","다시 상점에 진열하기","땅속에 묻기"],answer:0,explain:"재활용품은 재료에 맞는 처리를 위해 먼저 종류별로 분류합니다."},
      {q:"글에서 폐지를 재활용하는 방법으로 설명한 것은 무엇인가요?",choices:["불에 태워 금속으로 만든다.","물에 풀어 섬유를 분리해 새 종이를 만든다.","흙과 섞어 유리병을 만든다.","얼려서 플라스틱으로 바꾼다."],answer:1,explain:"폐지는 물에 풀어 종이 섬유를 분리한 뒤 새로운 종이를 만드는 데 사용할 수 있습니다."},
      {q:"재활용을 어렵게 만들 수 있는 경우는 무엇인가요?",choices:["재료별로 잘 분류한 경우","깨끗하게 비운 유리병","음식물이 묻거나 여러 재료가 섞인 물건","종류에 맞게 모은 금속 캔"],answer:2,explain:"음식물 등 이물질이 묻거나 여러 재료가 섞이면 분리와 처리 과정이 어려워질 수 있습니다."},
      {q:"글쓴이가 마지막 문단에서 강조한 태도는 무엇인가요?",choices:["모든 쓰레기를 한곳에 버리기","재활용만 하면 쓰레기를 줄일 필요가 없다고 생각하기","올바르게 분리배출하고 쓰레기 자체도 줄이기","재활용품을 사용하지 않기"],answer:2,explain:"재활용과 함께 올바른 분리배출, 불필요한 쓰레기를 줄이는 습관이 중요하다고 강조합니다."}
    ]
  }
];


const deeperKoreanQuestions:Record<string,KoreanQuestion[]> = {
environment:[
{q:"나무를 심는 것과 함께 돌보는 일도 중요하다고 한 까닭은?",choices:["심기만 하면 어디서나 저절로 자라기 때문에","나무가 건강하게 자라야 그늘과 생물의 서식 공간을 계속 제공하기 때문에","나무가 많으면 도로가 넓어지기 때문에","나무는 여름에만 필요하기 때문에"],answer:1,explain:"나무가 잘 자라야 그늘과 서식 공간 등 환경에 주는 이점도 이어집니다."},
{q:"이 글의 설명 방식으로 가장 알맞은 것은?",choices:["도시 나무의 역할과 감소했을 때의 영향을 설명하고 실천을 제안한다.","나무 종류를 시대순으로 나열한다.","도시와 농촌 인구를 통계로 비교한다.","나무 심는 도구의 사용법만 안내한다."],answer:0,explain:"나무의 이점, 감소했을 때의 문제, 나무를 가꾸자는 제안의 순서로 전개합니다."}],
science:[
{q:"구름 속 물방울이 커져 비가 되는 과정을 바르게 나타낸 것은?",choices:["수증기 상승 → 냉각·응결 → 물방울이 커짐 → 비","비 → 수증기 → 얼음 → 구름","응결 → 바다로 이동 → 증발 → 눈","구름 생성 → 물이 사라짐 → 비"],answer:0,explain:"수증기가 높은 곳에서 식어 응결하고, 물방울이 커져 떨어지면 비가 됩니다."},
{q:"물이 다시 수증기가 된다고 설명한 까닭은?",choices:["물의 순환이 계속 이어진다는 점을 보여 주기 위해","비가 더 이상 내리지 않는다는 점을 강조하기 위해","구름이 땅속에서 만들어짐을 설명하기 위해","바닷물이 모두 사라짐을 보여 주기 위해"],answer:0,explain:"물은 증발과 응결, 강수 등을 거쳐 여러 장소와 상태를 오가는 물의 순환을 합니다."}],
society:[
{q:"도서관을 편리하게 이용하도록 하기 위한 방법으로 글에 나오지 않은 것은?",choices:["어린이와 어르신이 오가기 쉬운 위치인지 살핀다.","필요한 책과 자료가 골고루 있는지 살핀다.","주민이 의견을 나누고 운영에 참여한다.","이용자 의견과 관계없이 자료를 줄인다."],answer:3,explain:"글은 접근성, 자료의 다양성, 주민 참여를 제안합니다."},
{q:"글의 관점에서 도서관을 가장 잘 설명한 것은?",choices:["책을 빌리는 기능만 있는 시설","지역 주민의 배움과 정보 이용, 만남을 돕는 공간","어린이만 이용할 수 있는 공부방","컴퓨터만 사용하는 시설"],answer:1,explain:"도서관은 책 대출 외에도 배움과 정보 접근, 주민 간 만남을 지원합니다."}],
history:[
{q:"해시계와 물시계를 함께 설명한 이유로 가장 알맞은 것은?",choices:["두 도구가 모두 밤에만 사용되었음을 보이려고","각 도구의 원리와 한계를 비교해 시간 측정 방법의 발달을 보여 주려고","두 도구가 전기를 사용했음을 설명하려고","옛날에는 시간을 측정할 필요가 없었음을 보이려고"],answer:1,explain:"해시계는 햇빛을, 물시계는 물의 흐름을 이용한다는 차이를 통해 시간 측정 도구의 발달을 설명합니다."},
{q:"시간 측정 도구가 발달한 근본적인 필요는 무엇인가요?",choices:["더 정확하게 시간을 알고 생활과 약속을 맞추려는 필요","건물을 더 높게 지으려는 필요","계절을 없애려는 필요","해와 달의 움직임을 바꾸려는 필요"],answer:0,explain:"사람들은 생활과 일을 조정하고 약속을 맞추기 위해 더 정확한 시간 측정 도구를 발전시켰습니다."}],
technology:[
{q:"재활용과 쓰레기 줄이기의 관계를 가장 잘 설명한 것은?",choices:["재활용만 하면 쓰레기를 줄일 필요가 없다.","재활용과 함께 쓰레기 발생 자체를 줄이는 습관도 중요하다.","모든 물건은 반드시 재활용할 수 있다.","분리배출은 재활용과 관계가 없다."],answer:1,explain:"글은 재활용의 이점과 함께 모든 물건을 재활용할 수는 없으므로 쓰레기 자체를 줄이는 습관도 강조합니다."},
{q:"재활용 과정에서 종류별 분류와 이물질 제거가 필요한 까닭은?",choices:["재료 특성에 맞게 처리해야 새 자원으로 활용하기 쉽기 때문에","물건의 색을 같게 만들기 위해","재활용품 무게를 늘리기 위해","새로운 쓰레기를 만들기 위해"],answer:0,explain:"재료마다 처리 방법이 다르므로 종류를 나누고 이물질을 제거해야 재활용하기 쉽습니다."}]
};
for(const lesson of koreanLessons){lesson.questions.push(...(deeperKoreanQuestions[lesson.id]??[]));}
const reasoningKoreanQuestions:Record<string,KoreanQuestion[]> = {
environment:[{q:"도시의 나무를 가꾸는 실천이 필요한 가장 중요한 이유는 무엇인가요?",choices:["도시의 모든 건물을 없애기 위해","나무가 주는 환경적 이점을 오래 유지하기 위해","도로의 길이를 늘리기 위해","계절의 변화를 막기 위해"],answer:1,explain:"나무가 주는 그늘과 생물의 서식 공간 등을 오래 유지하려면 심고 돌보는 일이 모두 중요합니다."}],
science:[{q:"구름 속 물방울이 충분히 커지고 무거워진 뒤 일어나는 일은 무엇인가요?",choices:["공기 중으로 모두 사라진다.","땅으로 떨어져 비가 된다.","바로 바닷물로 바뀐다.","햇빛으로 변한다."],answer:1,explain:"물방울이 서로 합쳐져 무거워지면 공기 중에 떠 있기 어려워져 땅으로 떨어집니다."}],
society:[{q:"도서관에 컴퓨터와 정보 검색 기회를 마련하는 것은 어떤 역할을 보여 주나요?",choices:["책만 보관하는 역할","주민의 정보 접근과 배움을 돕는 역할","어린이만 이용하게 하는 역할","주민 참여를 제한하는 역할"],answer:1,explain:"컴퓨터와 정보 검색 기회는 도서관이 주민의 정보 접근과 배움을 지원한다는 점을 보여 줍니다."}],
history:[{q:"해시계와 물시계의 차이를 바르게 설명한 것은 무엇인가요?",choices:["해시계는 물의 흐름을, 물시계는 그림자를 이용한다.","해시계는 햇빛을, 물시계는 물의 흐름을 이용한다.","두 도구 모두 전기를 이용한다.","두 도구 모두 밤에만 사용할 수 있다."],answer:1,explain:"해시계는 그림자의 위치와 길이를, 물시계는 물이 흐르거나 차오르는 모습을 이용합니다."}],
technology:[{q:"폐지와 유리병의 재활용 방법을 구체적으로 제시한 까닭은 무엇인가요?",choices:["재활용은 재료에 따라 처리 과정이 다르다는 점을 보여 주기 위해","모든 쓰레기를 같은 방법으로 처리할 수 있음을 보이기 위해","재활용에는 분류 과정이 필요 없음을 설명하기 위해","유리병이 종이로 바뀐다는 점을 강조하기 위해"],answer:0,explain:"폐지는 물에 풀어 섬유를 분리하고, 유리병은 종류에 따라 분류해 녹이는 등 재료별 처리 방법이 다릅니다."}]
};
for(const lesson of koreanLessons){lesson.questions.push(...(reasoningKoreanQuestions[lesson.id]??[]));}

type KoreanAttempt = {id:string;lessonId:string;title:string;category:string;date:string;score:number;total:number;answers:number[];wrong:number[]};
const HISTORY_KEY="baeeumon-korean-history-v1";
const questionType=(q:string)=>q.includes("중심")||q.includes("목적")?"중심 내용":q.includes("일치")||q.includes("알맞지")?"내용 확인":q.includes("까닭")||q.includes("이유")?"원인과 결과":q.includes("무엇")?"세부 정보":"내용 이해";

function KoreanLearningRoom() {
 const [lessonId,setLessonId]=useState("environment"),[index,setIndex]=useState(0),[selected,setSelected]=useState<number|null>(null),[checked,setChecked]=useState(false),[answers,setAnswers]=useState<(number|null)[]>([]),[finished,setFinished]=useState(false),[recorded,setRecorded]=useState(false),[history,setHistory]=useState<KoreanAttempt[]>([]),[reviewMode,setReviewMode]=useState(false),[wrongIndexes,setWrongIndexes]=useState<number[]>([]);
 const [historyLoaded,setHistoryLoaded]=useState(false);
 const lesson=koreanLessons.find(x=>x.id===lessonId)??koreanLessons[0];
 const questionIndexes=reviewMode?wrongIndexes:lesson.questions.map((_,i)=>i);
 const actualIndex=questionIndexes[index]??0,current=lesson.questions[actualIndex];
 const score=answers.reduce<number>((n,v,i)=>n+(v!==null&&v===lesson.questions[i].answer?1:0),0);
 const attempts=history.filter(x=>x.lessonId===lessonId),bestScore=attempts.reduce((n,x)=>Math.max(n,x.score),0),latest=attempts[0];
 const overallRight=history.reduce((n,x)=>n+x.score,0),overallTotal=history.reduce((n,x)=>n+x.total,0);
 const typeStats=(()=>{const d:Record<string,{right:number;total:number}>={};for(const h of history){const l=koreanLessons.find(x=>x.id===h.lessonId);if(!l)continue;for(let i=0;i<h.answers.length;i++){const t=questionType(l.questions[i]?.q??"");d[t]??={right:0,total:0};d[t].total++;if(h.answers[i]===l.questions[i]?.answer)d[t].right++;}}return Object.entries(d).sort((x,y)=>x[1].right/x[1].total-y[1].right/y[1].total);})();
 useEffect(()=>{try{const raw=localStorage.getItem(HISTORY_KEY);if(raw)setHistory(JSON.parse(raw) as KoreanAttempt[]);}catch{setHistory([]);}setHistoryLoaded(true);},[]);
 function persist(next:KoreanAttempt[]){setHistory(next);localStorage.setItem(HISTORY_KEY,JSON.stringify(next));}
 function chooseLesson(id:string){setLessonId(id);setIndex(0);setSelected(null);setChecked(false);setAnswers([]);setFinished(false);setRecorded(false);setReviewMode(false);setWrongIndexes([]);}
 function submitAnswer(){if(selected===null)return;setAnswers(p=>{const n=[...p];n[actualIndex]=selected;return n;});setChecked(true);}
 function nextQuestion(){if(index===questionIndexes.length-1){setFinished(true);if(!recorded&&!reviewMode){const final=[...answers];final[actualIndex]=selected as number;const finalScore=final.reduce<number>((n,v,i)=>n+(v!==null&&v===lesson.questions[i].answer?1:0),0);const wrong=lesson.questions.map((_,i)=>i).filter(i=>final[i]!==lesson.questions[i].answer);const entry:KoreanAttempt={id:Date.now().toString(),lessonId,title:lesson.title,category:lesson.category,date:new Date().toLocaleString("ko-KR"),score:finalScore,total:lesson.questions.length,answers:final.map(v=>v??-1),wrong};persist([entry,...history].slice(0,100));const total=Number(localStorage.getItem("baeeumon-completed")||"0")+1;localStorage.setItem("baeeumon-completed",String(total));window.dispatchEvent(new Event("baeeumon-completed"));setRecorded(true);}return;}setIndex(p=>p+1);setSelected(null);setChecked(false);}
 function retry(){setIndex(0);setSelected(null);setChecked(false);setAnswers([]);setFinished(false);setRecorded(false);setReviewMode(false);setWrongIndexes([]);}
 function startWrongReview(){if(!latest||!latest.wrong.length)return;setWrongIndexes(latest.wrong);setIndex(0);setSelected(null);setChecked(false);setAnswers([]);setFinished(false);setRecorded(false);setReviewMode(true);}
 function closeWrongReview(){retry();}
 return <div className="korean-room">
  <div className="room-heading"><div><span className="eyebrow">KOREAN READING</span><h2>국어 학습실</h2><p>읽고 풀고 복습하며 독해력을 키워 봐요.</p></div><span className="room-level">초등 6학년 · 기본</span></div>
  <section className="topic-panel"><div className="topic-heading"><div><span className="eyebrow">CHOOSE A TOPIC</span><h3>어떤 글을 읽어 볼까요?</h3></div><span>{koreanLessons.length}개 지문</span></div><div className="topic-list">{koreanLessons.map(item=>{const rs=history.filter(h=>h.lessonId===item.id),best=rs.reduce((n,h)=>Math.max(n,h.score),0);return <button key={item.id} className={"topic-button"+(lessonId===item.id?" active":"")} onClick={()=>chooseLesson(item.id)}><span>{item.category}</span><strong>{item.title}</strong><small> {rs.length?"학습 "+rs.length+"회 · 최고 "+best+"/"+item.questions.length:"아직 학습 기록 없음"}</small>{lessonId===item.id?<b>선택됨</b>:null}</button>;})}</div></section>
  <section className="korean-record-overview"><div className="record-stat"><small>전체 학습</small><strong>{history.length}<em>회</em></strong></div><div className="record-stat"><small>전체 정답률</small><strong>{overallTotal?Math.round(overallRight/overallTotal*100):0}<em>%</em></strong></div><div className="record-stat"><small>이 지문 최고 점수</small><strong>{bestScore}<em>/{lesson.questions.length}</em></strong></div></section>
  <section className="reading-card"><div className="reading-title"><span className="reading-icon">▤</span><div><span className="eyebrow">{reviewMode?"WRONG ANSWER REVIEW":"오늘의 비문학 읽기 · "+lesson.category}</span><h3>{reviewMode?"틀린 문제 다시 풀기":lesson.title}</h3></div></div>{!reviewMode?<div className="passage">{lesson.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div>:<p className="review-intro">최근 학습에서 틀린 문제 {wrongIndexes.length}개를 다시 풀어 봐요.</p>}</section>
  <section className="quiz-card"><div className="quiz-top"><div><span className="eyebrow">COMPREHENSION QUIZ</span><h3>{reviewMode?"오답 복습":"읽은 내용을 확인해 봐요"}</h3></div><span className="quiz-count">{finished?"학습 완료":(index+1)+" / "+questionIndexes.length+" 문제"}</span></div><div className="progress-track"><div className="progress-fill" style={{width:(finished?100:((index+1)/questionIndexes.length)*100)+"%"}}/></div>
  {finished?<div className="result-panel"><div className="result-mark">✓</div><h3>{reviewMode?"오답 복습을 마쳤어요!":"국어 학습을 마쳤어요!"}</h3><p>{reviewMode?wrongIndexes.length+"개 오답 문제를 다시 확인했어요.":lesson.questions.length+"문제 중 "+score+"문제를 맞혔어요."}</p>{!reviewMode?<><div className="result-score">{Math.round(score/lesson.questions.length*100)}<small>점</small></div><p className="result-tip">{score===lesson.questions.length?"모든 문제를 맞혔어요!":"틀린 문제의 해설을 다시 읽고 오답 복습을 해 보세요."}</p></>:null}<div className="result-actions">{reviewMode?<button className="primary" onClick={closeWrongReview}>학습 화면으로 돌아가기</button>:<><button className="primary" onClick={retry}>다시 풀기</button>{latest?.wrong.length?<button className="secondary-action" onClick={startWrongReview}>틀린 문제 복습하기</button>:null}</>}</div></div>:<><div className="question-label">문제 {index+1} · {questionType(current.q)}</div><h4 className="korean-question">{current.q}</h4><div className="korean-choices">{current.choices.map((choice,i)=><button key={choice} disabled={checked} className={"korean-choice"+(selected===i?" selected":"")+(checked&&i===current.answer?" correct":"")+(checked&&selected===i&&selected!==current.answer?" incorrect":"")} onClick={()=>setSelected(i)}><span>{i+1}</span>{choice}{checked&&i===current.answer?<b>정답</b>:null}</button>)}</div>{checked?<div className={"answer-explanation "+(selected===current.answer?"right":"wrong")}><strong>{selected===current.answer?"정답이에요!":"아쉽지만 다시 배워 봐요."}</strong><p>{current.explain}</p><button className="primary" onClick={nextQuestion}>{index===questionIndexes.length-1?"결과 확인하기":"다음 문제"} →</button></div>:<button className="primary korean-submit" disabled={selected===null} onClick={submitAnswer}>정답 확인하기</button>}</>}</section>
  {!reviewMode?<><section className="record-grid"><div className="record-card"><div className="record-card-head"><div><span className="eyebrow">MY PROGRESS</span><h3>이 지문 학습 기록</h3></div><span>{attempts.length}회</span></div>{attempts.length?<div className="attempt-list">{attempts.slice(0,4).map(h=><div className="attempt-row" key={h.id}><span>{h.date}</span><strong>{h.score}/{h.total}점</strong><small>{Math.round(h.score/h.total*100)}%</small></div>)}</div>:<p className="empty-record">문제를 풀면 결과가 여기에 저장돼요.</p>}{latest?.wrong.length?<button className="secondary-action full-action" onClick={startWrongReview}>최근 오답 {latest.wrong.length}개 복습하기</button>:null}</div>
  <div className="record-card"><div className="record-card-head"><div><span className="eyebrow">READING SKILLS</span><h3>독해 유형별 정답률</h3></div></div>{typeStats.length?<div className="type-stat-list">{typeStats.map(([t,v])=><div className="type-stat" key={t}><div><span>{t}</span><strong>{Math.round(v.right/v.total*100)}%</strong></div><div className="type-track"><div style={{width:(v.right/v.total*100)+"%"}}/></div></div>)}</div>:<p className="empty-record">학습 기록이 쌓이면 취약한 독해 유형을 분석해 드려요.</p>}</div></section>
  <section className="record-card history-card"><div className="record-card-head"><div><span className="eyebrow">LEARNING HISTORY</span><h3>최근 학습 결과</h3></div><span>최대 100회 저장</span></div>{history.length?<div className="attempt-list">{history.slice(0,8).map(h=><div className="attempt-row history-row" key={h.id}><span>{h.date} · {h.category} · {h.title}</span><strong>{h.score}/{h.total}점</strong><small>{Math.round(h.score/h.total*100)}%</small></div>)}</div>:<p className="empty-record">아직 완료한 학습이 없어요.</p>}</section><p className="record-note">학습 기록은 현재 사용 중인 브라우저에 저장돼요. 다른 기기나 브라우저와 자동으로 공유되지는 않아요.</p></>:null}
 </div>;
}


type EnglishItem={word:string;meaning:string;pronunciation:string;example?:string;translation?:string;part:string;topic:string;level:number};
const curatedWordExamples:Record<string,[string,string]> = {
protect:["We should protect the trees in our town.","우리는 우리 마을의 나무를 보호해야 한다."],
discover:["Scientists discover new things by asking questions.","과학자들은 질문을 하며 새로운 것을 발견한다."],
instead:["I walked to school instead of taking the bus.","나는 버스를 타는 대신 걸어서 학교에 갔다."],
important:["Water is important for every living thing.","물은 모든 생명체에게 중요하다."],
prepare:["I prepare my school bag every evening.","나는 매일 저녁 학교 가방을 준비한다."],
different:["The two pictures look different.","두 그림은 서로 달라 보인다."],
increase:["The number of flowers may increase in spring.","봄에는 꽃의 수가 늘어날 수 있다."],
carefully:["Please read the directions carefully.","안내문을 주의 깊게 읽어 주세요."],
reason:["What is the reason for your choice?","네가 그렇게 선택한 이유는 무엇이니?"],
environment:["We can help the environment by saving water.","물을 절약하면 환경을 돕는 데 보탬이 된다."],
although:["Although it was cold, we played outside.","추웠지만 우리는 밖에서 놀았다."],
solve:["We worked together to solve the puzzle.","우리는 퍼즐을 풀기 위해 함께 노력했다."],
achieve:["She practiced every day to achieve her goal.","그녀는 목표를 이루기 위해 매일 연습했다."],
advice:["My teacher gave me useful advice.","선생님은 나에게 유용한 조언을 해 주셨다."],
agree:["I agree with your idea.","나는 네 생각에 동의한다."],
allow:["The rules allow students to ask questions.","그 규칙은 학생들이 질문하는 것을 허용한다."],
ancient:["We learned about an ancient city.","우리는 고대 도시에 대해 배웠다."],
arrive:["The train will arrive at noon.","기차는 정오에 도착할 것이다."],
attention:["Please pay attention to the speaker.","말하는 사람에게 주의를 기울여 주세요."],
avoid:["We should avoid wasting food.","우리는 음식을 낭비하는 일을 피해야 한다."],
balance:["It is important to keep a balance between work and rest.","일과 휴식 사이의 균형을 유지하는 것이 중요하다."],
behavior:["Kind behavior makes a classroom pleasant.","친절한 행동은 교실을 즐겁게 만든다."],
benefit:["Walking has many benefits for our health.","걷기는 건강에 많은 이점이 있다."],
borrow:["Can I borrow this book?","이 책을 빌려도 될까요?"],
compare:["Let's compare the two answers.","두 답을 비교해 보자."],
complete:["Please complete the final question.","마지막 문제를 끝내 주세요."],
continue:["We will continue the lesson tomorrow.","우리는 내일 수업을 이어 갈 것이다."],
create:["The students create a poster together.","학생들은 함께 포스터를 만든다."],
decide:["We need to decide where to meet.","우리는 어디에서 만날지 결정해야 한다."],
describe:["Can you describe what you saw?","네가 본 것을 설명해 줄 수 있니?"],
develop:["Children develop new skills through practice.","아이들은 연습을 통해 새로운 기술을 발달시킨다."],
during:["Please stay quiet during the movie.","영화가 상영되는 동안 조용히 해 주세요."],
effect:["Exercise has a positive effect on health.","운동은 건강에 긍정적인 영향을 준다."],
effort:["Your effort will help you improve.","너의 노력은 실력을 높이는 데 도움이 될 것이다."],
energy:["The sun gives Earth light and energy.","태양은 지구에 빛과 에너지를 준다."],
explain:["Please explain your answer.","답을 설명해 주세요."],
gather:["We gather leaves in the school garden.","우리는 학교 정원에서 나뭇잎을 모은다."],
improve:["Reading every day can improve your vocabulary.","매일 책을 읽으면 어휘력을 높일 수 있다."],
include:["The list includes three important rules.","그 목록에는 중요한 규칙 세 가지가 포함되어 있다."],
invent:["People invent tools to solve problems.","사람들은 문제를 해결하기 위해 도구를 발명한다."],
measure:["We measure the length with a ruler.","우리는 자로 길이를 잰다."],
notice:["Did you notice the small change?","작은 변화를 알아차렸니?"],
opinion:["Everyone can share an opinion politely.","누구나 정중하게 의견을 나눌 수 있다."],
practice:["I practice English for ten minutes a day.","나는 하루에 10분씩 영어를 연습한다."],
produce:["Plants produce food using sunlight.","식물은 햇빛을 이용해 양분을 만든다."],
recycle:["We recycle paper and plastic bottles.","우리는 종이와 플라스틱병을 재활용한다."],
reduce:["Turning off lights can reduce energy use.","불을 끄면 에너지 사용을 줄일 수 있다."],
respect:["We should respect different opinions.","우리는 서로 다른 의견을 존중해야 한다."],
share:["I share my notes with my classmates.","나는 학급 친구들과 필기를 공유한다."],
suggest:["I suggest taking a short break.","나는 잠깐 쉬는 것을 제안한다."],
support:["Our family supports each other.","우리 가족은 서로를 응원하고 돕는다."],
temperature:["The temperature is lower at night.","밤에는 기온이 더 낮다."],
tradition:["Making rice cakes is a holiday tradition.","떡을 만드는 것은 명절의 전통이다."],
volunteer:["My sister is a volunteer at the library.","내 언니는 도서관에서 자원봉사자로 활동한다."],
wildlife:["The forest is home to much wildlife.","그 숲은 많은 야생 생물의 보금자리다."]
};

const rawWords=[
["protect","보호하다","동사","환경",1],["discover","발견하다","동사","탐구",2],["instead","대신에","부사","기본",2],["important","중요한","형용사","기본",1],["prepare","준비하다","동사","생활",1],["different","다른","형용사","기본",1],["increase","증가하다","동사","과학",2],["carefully","주의 깊게","부사","학습",2],["reason","이유","명사","학습",1],["environment","환경","명사","환경",2],["although","비록 ~일지라도","접속사","문법",3],["solve","해결하다","동사","학습",1],
["achieve","성취하다","동사","학습",2],["active","활동적인","형용사","생활",1],["advice","조언","명사","생활",2],["afraid","두려워하는","형용사","감정",1],["agree","동의하다","동사","소통",1],["allow","허락하다","동사","소통",2],["almost","거의","부사","기본",1],["ancient","고대의","형용사","역사",2],["appear","나타나다","동사","기본",1],["area","지역","명사","사회",1],["arrive","도착하다","동사","여행",1],["attention","주의","명사","학습",2],["available","이용할 수 있는","형용사","생활",3],["avoid","피하다","동사","생활",2],
["balance","균형","명사","과학",2],["behavior","행동","명사","사회",2],["believe","믿다","동사","감정",1],["benefit","이익, 혜택","명사","사회",2],["borrow","빌리다","동사","생활",1],["bright","밝은","형용사","자연",1],["build","짓다, 만들다","동사","기술",1],["care","돌보다, 관심","동사","생활",1],["cause","원인","명사","학습",2],["celebrate","축하하다","동사","문화",1],["century","세기","명사","역사",2],["certain","확실한","형용사","기본",2],["chance","기회","명사","생활",1],["choice","선택","명사","생활",1],["collect","모으다","동사","환경",1],
["compare","비교하다","동사","학습",2],["complete","완료하다","동사","학습",1],["continue","계속하다","동사","학습",1],["create","창조하다","동사","기술",2],["culture","문화","명사","사회",1],["curious","호기심이 많은","형용사","감정",2],["decide","결정하다","동사","생활",1],["describe","묘사하다","동사","학습",2],["develop","발달하다, 개발하다","동사","과학",2],["difference","차이","명사","학습",2],["difficult","어려운","형용사","기본",1],["direction","방향","명사","여행",1],["during","~동안","전치사","문법",2],["early","일찍, 이른","부사","기본",1],
["earth","지구","명사","과학",1],["education","교육","명사","사회",2],["effect","영향, 효과","명사","과학",2],["effort","노력","명사","학습",1],["energy","에너지","명사","과학",2],["enough","충분한","형용사","기본",1],["especially","특히","부사","기본",2],["experience","경험","명사","생활",2],["explain","설명하다","동사","학습",1],["express","표현하다","동사","소통",2],
["fact","사실","명사","학습",1],["fair","공정한","형용사","사회",2],["famous","유명한","형용사","문화",1],["future","미래","명사","시간",1],["gather","모으다","동사","생활",2],["general","일반적인","형용사","기본",2],["goal","목표","명사","학습",1],["grow","자라다","동사","자연",1],["healthy","건강한","형용사","생활",1],["however","그러나","부사","문법",2],
["imagine","상상하다","동사","감정",1],["improve","향상시키다","동사","학습",1],["include","포함하다","동사","학습",2],["information","정보","명사","학습",1],["invent","발명하다","동사","기술",2],["journey","여행","명사","여행",1],["knowledge","지식","명사","학습",2],["language","언어","명사","소통",1],["local","지역의","형용사","사회",1],["manage","관리하다","동사","생활",2],
["measure","측정하다","동사","과학",2],["memory","기억","명사","학습",1],["natural","자연의","형용사","자연",1],["notice","알아차리다","동사","학습",2],["opinion","의견","명사","소통",2],["organize","정리하다","동사","학습",2],["patient","참을성 있는","형용사","감정",2],["perhaps","아마","부사","기본",2],["popular","인기 있는","형용사","문화",1],["possible","가능한","형용사","기본",1],
["practice","연습하다, 연습","동사","학습",1],["produce","생산하다","동사","기술",2],["progress","진전, 발전","명사","학습",2],["protective","보호하는","형용사","환경",3],["provide","제공하다","동사","사회",2],["recycle","재활용하다","동사","환경",1],["reduce","줄이다","동사","환경",2],["remember","기억하다","동사","학습",1],["respect","존중하다","동사","소통",2],["responsible","책임이 있는","형용사","사회",3],
["safe","안전한","형용사","생활",1],["share","나누다, 공유하다","동사","소통",1],["similar","비슷한","형용사","학습",2],["solution","해결책","명사","학습",2],["special","특별한","형용사","기본",1],["suggest","제안하다","동사","소통",2],["support","돕다, 지지하다","동사","소통",2],["temperature","온도","명사","과학",2],["tradition","전통","명사","문화",2],["understand","이해하다","동사","학습",1],
["useful","유용한","형용사","생활",1],["usually","보통","부사","기본",1],["various","다양한","형용사","기본",2],["weather","날씨","명사","자연",1],["wonder","궁금해하다","동사","감정",1],["wonderful","멋진","형용사","감정",1],["wonderfully","멋지게","부사","기본",2],["wondering","궁금해하는","형용사","감정",2],["volunteer","자원봉사자","명사","사회",2],["wildlife","야생 생물","명사","환경",2]
] as const;
const englishWords:EnglishItem[]=rawWords.map(([word,meaning,part,topic,level])=>({word,meaning,pronunciation:"",part,topic,level,example:curatedWordExamples[word]?.[0],translation:curatedWordExamples[word]?.[1]}));
type EnglishQuestion={id:string;unit:string;kind:string;prompt:string;choices:string[];answer:number;explain:string};
const sentenceBank=[
{sentence:"The little bird sings every morning.",translation:"작은 새는 매일 아침 노래한다.",kind:"문장 구조",question:"이 문장에서 주어는 무엇인가요?",choices:["The little bird","sings","every morning","bird sings"],answer:0,explain:"The little bird가 노래하는 주체이므로 주어입니다."},
{sentence:"My brother plays soccer after school.",translation:"내 남동생은 방과 후에 축구를 한다.",kind:"문장 구조",question:"이 문장에서 동사는 무엇인가요?",choices:["My brother","plays","soccer","after school"],answer:1,explain:"plays는 주어가 하는 동작을 나타내는 동사입니다."},
{sentence:"Although it was raining, we enjoyed the game.",translation:"비가 오고 있었지만 우리는 경기를 즐겼다.",kind:"문장 해석",question:"문장의 알맞은 해석은?",choices:["비가 오고 있었지만 우리는 경기를 즐겼다.","비가 오기 전에 경기를 끝냈다.","우리는 경기를 싫어했다.","비가 오면 경기를 즐길 수 없다."],answer:0,explain:"Although는 여기서 '~이지만'이라는 양보의 의미를 나타냅니다."},
{sentence:"The library offers a quiet place to study.",translation:"도서관은 공부할 조용한 장소를 제공한다.",kind:"문장 해석",question:"문장의 알맞은 해석은?",choices:["도서관은 공부할 조용한 장소를 제공한다.","도서관은 조용한 장소를 찾는다.","도서관에서 공부할 장소를 빌렸다.","도서관은 사람들을 조용하게 만든다."],answer:0,explain:"offers는 제공한다, a quiet place는 조용한 장소, to study는 공부할이라는 뜻입니다."},
{sentence:"Students read books in the classroom.",translation:"학생들은 교실에서 책을 읽는다.",kind:"문장 구조",question:"장소를 나타내는 부분은?",choices:["Students","read books","in the classroom","books"],answer:2,explain:"in the classroom은 '교실에서'라는 장소를 나타냅니다."},
{sentence:"Plants need sunlight and water to grow.",translation:"식물은 자라기 위해 햇빛과 물이 필요하다.",kind:"문장 해석",question:"문장의 중심 내용은?",choices:["식물이 자라려면 햇빛과 물이 필요하다.","식물은 밤에만 자란다.","물은 식물에 필요하지 않다.","햇빛은 식물의 성장을 막는다."],answer:0,explain:"need는 필요로 하다, to grow는 자라기 위해라는 뜻입니다."},
{sentence:"We should turn off the lights when we leave a room.",translation:"방을 나갈 때 우리는 불을 꺼야 한다.",kind:"문장 해석",question:"when we leave a room은 무엇을 나타내나요?",choices:["시간","장소","이유","비교"],answer:0,explain:"when은 '~할 때'라는 뜻으로 시간 정보를 나타냅니다."},
{sentence:"The boy who lives next door is my friend.",translation:"옆집에 사는 소년은 내 친구이다.",kind:"문장 구조",question:"주어에 해당하는 부분은?",choices:["The boy who lives next door","is","my friend","next door"],answer:0,explain:"The boy who lives next door 전체가 문장의 주어입니다."},
{sentence:"If you practice every day, you will improve.",translation:"매일 연습하면 너는 실력이 향상될 것이다.",kind:"문장 해석",question:"문장에서 조건을 나타내는 말은?",choices:["If","every day","will","improve"],answer:0,explain:"If는 '~한다면'이라는 조건을 나타냅니다."},
{sentence:"Many people use bicycles because they are convenient.",translation:"많은 사람들은 자전거가 편리하기 때문에 자전거를 이용한다.",kind:"문장 해석",question:"because가 나타내는 의미는?",choices:["이유","대조","시간","목적"],answer:0,explain:"because는 이유를 나타내며 '~때문에'라는 뜻입니다."},
{sentence:"The museum was built more than one hundred years ago.",translation:"그 박물관은 100년도 더 전에 지어졌다.",kind:"문장 해석",question:"문장의 동사 부분은?",choices:["The museum","was built","more than","one hundred years ago"],answer:1,explain:"was built는 '지어졌다'라는 수동태 동사 표현입니다."},
{sentence:"Although the task was difficult, Mina finished it.",translation:"그 과제가 어려웠지만 미나는 그것을 끝냈다.",kind:"문장 해석",question:"although가 문장에서 연결하는 내용의 관계는?",choices:["양보·대조","원인·결과","시간의 순서","목적"],answer:0,explain:"어려웠지만 끝냈다는 양보의 관계를 나타냅니다."},
{sentence:"Our team worked together to solve the problem.",translation:"우리 팀은 문제를 해결하기 위해 함께 노력했다.",kind:"문장 구조",question:"to solve the problem이 나타내는 의미는?",choices:["목적","장소","시간","비교"],answer:0,explain:"to부정사가 '~하기 위해'라는 목적의 의미로 쓰였습니다."},
{sentence:"There are many stars in the night sky.",translation:"밤하늘에는 많은 별이 있다.",kind:"문장 해석",question:"문장의 알맞은 해석은?",choices:["밤하늘에는 많은 별이 있다.","별은 낮에만 보인다.","하늘에는 별이 없다.","밤하늘은 별보다 크다."],answer:0,explain:"There are는 '~들이 있다'라는 존재를 나타내는 표현입니다."},
{sentence:"Reading books helps us learn new things.",translation:"책을 읽는 것은 우리가 새로운 것을 배우는 데 도움이 된다.",kind:"문장 구조",question:"문장의 주어 역할을 하는 부분은?",choices:["Reading books","helps","us","new things"],answer:0,explain:"동명사 Reading books가 문장의 주어 역할을 합니다."},
{sentence:"The river becomes wider as it flows toward the sea.",translation:"그 강은 바다를 향해 흐르면서 더 넓어진다.",kind:"문장 해석",question:"as가 이 문장에서 나타내는 의미는?",choices:["~하면서","~에도 불구하고","~하기 위해","~대신에"],answer:0,explain:"as는 여기서 두 일이 함께 진행됨을 나타내며 '~하면서'로 해석할 수 있습니다."},
{sentence:"Please speak slowly so that everyone can understand.",translation:"모두가 이해할 수 있도록 천천히 말해 주세요.",kind:"문장 해석",question:"so that이 나타내는 의미는?",choices:["목적","대조","원인","시간"],answer:0,explain:"so that은 목적을 나타내며 '~할 수 있도록'이라는 뜻입니다."},
{sentence:"The students are excited about the science project.",translation:"학생들은 과학 프로젝트에 대해 신이 나 있다.",kind:"문장 구조",question:"주어는 무엇인가요?",choices:["The students","are","excited","the science project"],answer:0,explain:"The students가 상태의 주체이므로 주어입니다."},
{sentence:"My grandmother grows vegetables in her garden.",translation:"우리 할머니는 정원에서 채소를 기르신다.",kind:"문장 구조",question:"목적어는 무엇인가요?",choices:["My grandmother","grows","vegetables","in her garden"],answer:2,explain:"vegetables는 동사 grows의 대상이므로 목적어입니다."},
{sentence:"After the rain stopped, the children went outside.",translation:"비가 그친 후 아이들은 밖으로 나갔다.",kind:"문장 해석",question:"After가 나타내는 의미는?",choices:["~한 후에","~하기 전에","~때문에","~에도 불구하고"],answer:0,explain:"After는 시간의 순서를 나타내며 '~한 후에'라는 뜻입니다."},
];
sentenceBank.push(
{sentence:"The students planted flowers beside the school gate.",translation:"학생들은 학교 정문 옆에 꽃을 심었다.",kind:"문장 해석",question:"beside가 나타내는 의미는?",choices:["~옆에","~때문에","~동안","~보다"],answer:0,explain:"beside는 위치를 나타내며 '~옆에'라는 뜻입니다."},
{sentence:"If we save water, we can protect the environment.",translation:"물을 절약하면 환경을 보호할 수 있다.",kind:"문장 해석",question:"조건을 나타내는 부분은?",choices:["If we save water","we can protect","the environment","protect"],answer:0,explain:"If we save water가 '~물을 절약하면'이라는 조건을 나타냅니다."},
{sentence:"The book on the desk belongs to my sister.",translation:"책상 위에 있는 책은 내 여동생의 것이다.",kind:"문장 구조",question:"on the desk가 꾸며 주는 말은?",choices:["The book","belongs","my sister","to"],answer:0,explain:"on the desk는 책의 위치를 설명하며 The book을 꾸며 줍니다."},
{sentence:"Because the road was wet, the driver slowed down.",translation:"도로가 젖어 있었기 때문에 운전자는 속도를 줄였다.",kind:"문장 해석",question:"Because가 나타내는 의미는?",choices:["이유","양보","목적","비교"],answer:0,explain:"Because는 원인을 나타내며 '~이기 때문에'라고 해석합니다."},
{sentence:"Our class collected cans to help the environment.",translation:"우리 반은 환경을 돕기 위해 캔을 모았다.",kind:"문장 해석",question:"to help the environment가 나타내는 의미는?",choices:["목적","시간","장소","대조"],answer:0,explain:"to help는 '~하기 위해'라는 목적을 나타냅니다."},
{sentence:"The girl with a red umbrella is waiting for the bus.",translation:"빨간 우산을 든 소녀는 버스를 기다리고 있다.",kind:"문장 구조",question:"주어는 무엇인가요?",choices:["The girl with a red umbrella","is waiting","for the bus","a red umbrella"],answer:0,explain:"The girl with a red umbrella 전체가 문장의 주어입니다."},
{sentence:"We were tired, but we finished the project.",translation:"우리는 피곤했지만 프로젝트를 끝냈다.",kind:"문장 해석",question:"but이 나타내는 관계는?",choices:["대조","원인","시간","목적"],answer:0,explain:"but은 앞뒤 내용을 대조하며 '하지만'이라는 뜻입니다."},
{sentence:"A small seed can grow into a large tree.",translation:"작은 씨앗은 큰 나무로 자랄 수 있다.",kind:"문장 해석",question:"문장의 알맞은 해석은?",choices:["작은 씨앗은 큰 나무로 자랄 수 있다.","큰 나무는 씨앗을 먹는다.","씨앗은 자라지 않는다.","나무는 작은 씨앗을 만들 수 없다."],answer:0,explain:"can은 '~할 수 있다', grow into는 '~로 자라다'라는 뜻입니다."},
{sentence:"The museum is closed on Mondays, so we will visit it on Tuesday.",translation:"박물관은 월요일에 문을 닫아서 우리는 화요일에 방문할 것이다.",kind:"문장 해석",question:"so가 나타내는 의미는?",choices:["결과","대조","양보","조건"],answer:0,explain:"so는 앞 내용에 따른 결과를 나타내며 '그래서'라는 뜻입니다."},
{sentence:"People use maps when they travel to new places.",translation:"사람들은 새로운 장소로 여행할 때 지도를 사용한다.",kind:"문장 해석",question:"when이 나타내는 의미는?",choices:["시간","이유","목적","대조"],answer:0,explain:"when은 '~할 때'라는 시간의 의미를 나타냅니다."},
{sentence:"Although the test was difficult, Mina checked every answer.",translation:"시험이 어려웠지만 미나는 모든 답을 확인했다.",kind:"문장 해석",question:"Although가 나타내는 관계는?",choices:["양보","원인","목적","시간"],answer:0,explain:"Although는 양보의 의미로 해석합니다."},
{sentence:"The park became cleaner after volunteers picked up the litter.",translation:"자원봉사자들이 쓰레기를 주운 뒤 공원이 더 깨끗해졌다.",kind:"문장 해석",question:"after가 나타내는 의미는?",choices:["시간의 순서","대조","조건","목적"],answer:0,explain:"after는 시간의 순서를 나타냅니다."},
{sentence:"The machine stops automatically when the door opens.",translation:"문이 열리면 그 기계는 자동으로 멈춘다.",kind:"문장 해석",question:"when절이 나타내는 내용은?",choices:["기계가 멈추는 시점","기계가 만들어진 장소","기계의 크기","기계의 색깔"],answer:0,explain:"when the door opens는 기계가 멈추는 시점을 나타냅니다."},
{sentence:"Jisu borrowed a book that explains the solar system.",translation:"지수는 태양계를 설명하는 책을 빌렸다.",kind:"문장 구조",question:"that explains the solar system은 무엇을 꾸며 주나요?",choices:["Jisu","borrowed","a book","the solar system"],answer:2,explain:"that 이하의 관계절은 앞에 있는 a book을 꾸며 어떤 책인지 설명합니다."},
{sentence:"We reused the boxes instead of throwing them away.",translation:"우리는 상자를 버리는 대신 다시 사용했다.",kind:"문장 해석",question:"instead of의 의미는?",choices:["~하는 대신에","~때문에","~한 후에","~에도 불구하고"],answer:0,explain:"instead of는 대체하는 행동을 나타냅니다."}

);
function shuffle<T,>(items:T[]):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function makeWordQuestions(kind:string,count:number):EnglishQuestion[]{return shuffle(englishWords).slice(0,count).map((w,i)=>{const distractors=shuffle(englishWords.filter(x=>x.word!==w.word&&x.topic!==w.topic)).slice(0,3);const opts=shuffle([{text:kind==="영어 → 한국어"?w.meaning:w.word,correct:true},...distractors.map(x=>({text:kind==="영어 → 한국어"?x.meaning:x.word,correct:false}))]);return{id:"word-"+w.word+"-"+i,unit:"단어",kind:kind,prompt:kind==="영어 → 한국어"?"'"+w.word+"'의 뜻으로 알맞은 것은?":"'"+w.meaning+"'에 해당하는 영어 단어는?",choices:opts.map(x=>x.text),answer:opts.findIndex(x=>x.correct),explain:w.word+"는 '"+w.meaning+"'라는 뜻입니다. ("+w.topic+" 주제 · "+(w.level===1?"기초":w.level===2?"보통":"도전")+")"};});}
function makeSentenceQuestions(count:number):EnglishQuestion[]{return shuffle(sentenceBank).slice(0,count).map((s,i)=>{const options=shuffle(s.choices.map((text,index)=>({text,correct:index===s.answer})));return{id:"sentence-"+i+"-"+s.sentence,unit:"문장",kind:s.kind,prompt:"'"+s.sentence+"'\n"+s.question,choices:options.map(x=>x.text),answer:options.findIndex(x=>x.correct),explain:s.explain+"\n해석: "+s.translation};});}
type EnglishAttempt={id:string;date:string;unit:string;mode:string;score:number;total:number;wrong:string[]};
const ENGLISH_HISTORY_KEY="baeeumon-english-history-v1";
function EnglishLearningRoom(){
const [tab,setTab]=useState("단어카드"),[cardIndex,setCardIndex]=useState(0),[showMeaning,setShowMeaning]=useState(false);
const [quiz,setQuiz]=useState<EnglishQuestion[]>([]),[mode,setMode]=useState("영어 → 한국어"),[qi,setQi]=useState(0),[picked,setPicked]=useState<number|null>(null),[confirmed,setConfirmed]=useState(false),[finished,setFinished]=useState(false),[given,setGiven]=useState<number[]>([]);
const [history,setHistory]=useState<EnglishAttempt[]>([]),[wrongIds,setWrongIds]=useState<string[]>([]),[seconds,setSeconds]=useState(300),[timerOn,setTimerOn]=useState(false),[questionCount,setQuestionCount]=useState(10),[finishedScore,setFinishedScore]=useState<number|null>(null);
useEffect(()=>{try{const raw=localStorage.getItem(ENGLISH_HISTORY_KEY);if(raw)setHistory(JSON.parse(raw) as EnglishAttempt[]);}catch{setHistory([]);}},[]);
useEffect(()=>{if(!timerOn||finished)return;const t=window.setInterval(()=>setSeconds(s=>Math.max(0,s-1)),1000);return()=>window.clearInterval(t);},[timerOn,finished]);
const current=quiz[qi],right=given.reduce((n,v,i)=>n+(v===quiz[i]?.answer?1:0),0),totalRight=history.reduce((n,h)=>n+h.score,0),totalCount=history.reduce((n,h)=>n+h.total,0),latest=history[0];
function speak(word:string){if("speechSynthesis" in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(word);u.lang="en-US";u.rate=.85;window.speechSynthesis.speak(u);}}
function start(nextMode:string,onlyWrong=false){const count=questionCount;const list=onlyWrong?quiz.filter(q=>wrongIds.includes(q.id)):nextMode==="문장"?makeSentenceQuestions(Math.min(sentenceBank.length,count)):makeWordQuestions(nextMode,Math.min(englishWords.length,count));setMode(nextMode);setQuiz(list);setQi(0);setPicked(null);setConfirmed(false);setFinished(false);setFinishedScore(null);setGiven([]);setSeconds(Math.max(180,list.length*35));setTimerOn(true);setTab(nextMode==="문장"?"문장 학습":nextMode==="영어 → 한국어"?"영어→한국어":"한국어→영어");}
function save(final:number[]){const wrong=quiz.filter((q,i)=>final[i]!==q.answer).map(q=>q.id);setWrongIds(wrong);const entry:EnglishAttempt={id:Date.now().toString(),date:new Date().toLocaleString("ko-KR"),unit:mode==="문장"?"문장":"단어",mode,score:final.reduce((n,v,i)=>n+(v===quiz[i].answer?1:0),0),total:quiz.length,wrong};const next=[entry,...history].slice(0,100);setHistory(next);localStorage.setItem(ENGLISH_HISTORY_KEY,JSON.stringify(next));const n=Number(localStorage.getItem("baeeumon-completed")||"0")+1;localStorage.setItem("baeeumon-completed",String(n));window.dispatchEvent(new Event("baeeumon-completed"));}
useEffect(()=>{if(seconds!==0||!timerOn||finished||quiz.length===0)return;const final=Array.from({length:quiz.length},(_,i)=>given[i]??-1);const finalScore=final.reduce((n,v,i)=>n+(v===quiz[i].answer?1:0),0);setGiven(final);setFinishedScore(finalScore);setTimerOn(false);setFinished(true);save(final);},[seconds,timerOn,finished,quiz,given]);
function submit(){if(picked===null)return;setGiven(p=>{const a=[...p];a[qi]=picked;return a;});setConfirmed(true);}
function next(){const a=[...given];a[qi]=picked??-1;if(qi===quiz.length-1){const final=a.reduce((n,v,i)=>n+(v===quiz[i].answer?1:0),0);setGiven(a);setFinishedScore(final);setTimerOn(false);setFinished(true);save(a);}else{setGiven(a);setQi(x=>x+1);setPicked(null);setConfirmed(false);}}
const pct=totalCount?Math.round(totalRight/totalCount*100):0;const modeStats=['영어 → 한국어','한국어 → 영어','문장'].map(m=>{const rows=history.filter(h=>h.mode===m);const n=rows.reduce((a,h)=>a+h.total,0);const r=rows.reduce((a,h)=>a+h.score,0);return {mode:m,total:n,rate:n?Math.round(r/n*100):0};});
return <div className="english-room">
<div className="room-heading"><div><span className="eyebrow">ENGLISH LEARNING</span><h2>영어 학습실</h2><p>단어부터 문장까지, 듣고 읽고 직접 풀어 봐요.</p></div><span className="room-level">초등 6학년 · 기초~도전</span></div>
<div className="english-overview"><div><small>누적 학습</small><strong>{history.length}회</strong></div><div><small>전체 정답률</small><strong>{pct}%</strong></div><div><small>학습 단어</small><strong>{englishWords.length}개</strong></div></div>
<div className="english-count-control"><label htmlFor="english-count">시험 문제 수</label><select id="english-count" value={questionCount} onChange={e=>setQuestionCount(Number(e.target.value))}><option value={5}>5문제</option><option value={10}>10문제</option><option value={20}>20문제</option><option value={50}>50문제</option><option value={100}>100문제</option></select><span>문장 문제는 등록된 문장 수만큼 출제돼요.</span></div><nav className="english-tabs">{["단어카드","영어→한국어","한국어→영어","문장 학습","학습 기록"].map(x=><button key={x} className={tab===x?"active":""} onClick={()=>{setTab(x);setTimerOn(false);setQuiz([]);setQi(0);setPicked(null);setConfirmed(false);setFinished(false);setFinishedScore(null);setGiven([]);setSeconds(300);}}>{x}</button>)}</nav>
{tab==="단어카드"?<section className="english-panel"><div className="english-panel-head"><div><span className="eyebrow">VOCABULARY FLASHCARDS</span><h3>오늘의 필수 단어</h3></div><span>{cardIndex+1} / {englishWords.length}</span></div><button type="button" className="word-card" aria-label="단어 카드 뜻 보기 또는 가리기" onClick={()=>setShowMeaning(x=>!x)}><span className="word-part">{englishWords[cardIndex].part}</span><h3>{showMeaning?englishWords[cardIndex].meaning:englishWords[cardIndex].word}</h3><p>{showMeaning?englishWords[cardIndex].word:"카드를 눌러 뜻 확인하기"}</p><span className="word-hint">{showMeaning?"영어 단어와 뜻을 함께 확인해요":"뜻 보기"}</span></button><div className="word-actions"><button className="secondary-action" onClick={()=>speak(englishWords[cardIndex].word)}>🔊 발음 듣기</button><button className="secondary-action" onClick={()=>setShowMeaning(x=>!x)}>뜻 확인 / 가리기</button></div><div className="word-example"><strong>예문</strong><p>{englishWords[cardIndex].example??("The word "+englishWords[cardIndex].word+" is useful to learn.")}</p><small>{englishWords[cardIndex].translation??("이 단어의 뜻은 "+englishWords[cardIndex].meaning+"입니다.")}</small></div><div className="word-navigation"><button className="secondary-action" disabled={cardIndex===0} onClick={()=>{setCardIndex(x=>x-1);setShowMeaning(false);}}>이전 단어</button><button className="primary" onClick={()=>{setCardIndex(x=>(x+1)%englishWords.length);setShowMeaning(false);}}>다음 단어 →</button></div></section>:null}
{["영어→한국어","한국어→영어","문장 학습"].includes(tab)?<section className="english-panel"><div className="english-panel-head"><div><span className="eyebrow">TIMED QUIZ</span><h3>{finished?"학습 결과":tab==="문장 학습"?"문장 구조와 해석":"단어 뜻 확인 시험"}</h3></div><span className="english-timer">⏱ {Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</span></div>
{quiz.length===0?<div className="english-start"><p>제한 시간 안에 문제를 풀고 정답과 해설을 확인해요.</p><button className="primary" onClick={()=>start(tab==="문장 학습"?"문장":tab==="영어→한국어"?"영어 → 한국어":"한국어 → 영어")}>시험 시작하기 →</button></div>:finished?<div className="result-panel"><div className="result-mark">✓</div><h3>영어 학습을 마쳤어요!</h3><div className="result-score">{finishedScore??right}<small> / {quiz.length} 정답</small></div><p>{Math.round((finishedScore??right)/quiz.length*100)}% 정답률 · 결과가 저장됐어요.</p><div className="result-actions"><button className="primary" onClick={()=>start(mode)}>다시 풀기</button>{wrongIds.length>0?<button className="secondary-action" onClick={()=>start(mode,true)}>틀린 문제만 다시 풀기 ({wrongIds.length})</button>:null}</div></div>:current?<><div className="english-progress"><span>{qi+1} / {quiz.length} 문제</span><div><i style={{width:((qi+1)/quiz.length*100)+"%"}}/></div></div><span className="question-label">{current.unit} · {current.kind}</span><h4 className="english-question">{current.prompt}</h4><div className="korean-choices">{current.choices.map((x,i)=><button key={x} disabled={confirmed} className={"korean-choice"+(picked===i?" selected":"")+(confirmed&&i===current.answer?" correct":"")+(confirmed&&picked===i&&picked!==current.answer?" incorrect":"")} onClick={()=>setPicked(i)}><span>{i+1}</span>{x}{confirmed&&i===current.answer?<b>정답</b>:null}</button>)}</div>{confirmed?<div className={"answer-explanation "+(picked===current.answer?"right":"wrong")}><strong>{picked===current.answer?"정답이에요!":"해설을 확인해 봐요."}</strong><p>{current.explain}</p><button className="primary" onClick={next}>{qi===quiz.length-1?"결과 확인하기":"다음 문제"} →</button></div>:<button className="primary korean-submit" disabled={picked===null} onClick={submit}>정답 확인하기</button>}</>:null}</section>:null}
{tab==="학습 기록"?<section className="english-panel"><div className="english-panel-head"><div><span className="eyebrow">MY ENGLISH PROGRESS</span><h3>영어 학습 분석</h3></div></div><div className="english-overview inner"><div><small>완료한 시험</small><strong>{history.length}회</strong></div><div><small>누적 정답률</small><strong>{pct}%</strong></div><div><small>최근 점수</small><strong>{latest?latest.score+"/"+latest.total:"-"}</strong></div></div><div className="record-card-head"><h3>영역별 정답률</h3><span>취약 영역 확인</span></div><div className="english-mode-stats">{modeStats.map(m=><div key={m.mode}><span>{m.mode}</span><strong>{m.total?m.rate+"%":"기록 없음"}</strong><div><i style={{width:m.rate+"%"}}/></div></div>)}</div><div className="record-card-head"><h3>최근 학습 결과</h3><span>최대 100회</span></div>{history.length?history.slice(0,20).map(h=><div className="attempt-row" key={h.id}><span>{h.date} · {h.mode}</span><strong>{h.score}/{h.total}점</strong><small>{Math.round(h.score/h.total*100)}%</small></div>):<p className="empty-record">시험을 완료하면 학습 기록이 여기에 쌓여요.</p>}</section>:null}
<p className="record-note">발음은 기기와 브라우저의 음성 기능을 이용해 재생해요. 학습 기록은 이 브라우저에만 저장됩니다.</p></div>;
}


type MQ={id:string;unit:string;level:string;kind:string;prompt:string;choices:string[];answer:number;explain:string};
const mathBank:MQ[]=([
["f1","분수의 나눗셈","기본","계산","3/4 ÷ 1/2의 값은?",["3/8","1","1과 1/2","2"],2,"나누는 수의 역수를 곱해 3/4 × 2/1 = 6/4 = 1과 1/2입니다."],
["f2","분수의 나눗셈","응용","문장제","리본 2와 1/2 m를 1/4 m씩 자르면 몇 조각인가요?",["5","8","10","12"],2,"2와 1/2 ÷ 1/4 = 5/2 × 4 = 10조각입니다."],
["f3","분수의 나눗셈","사고력","추론","어떤 수를 2/3으로 나누었더니 3/2입니다. 어떤 수일까요?",["1","2/3","3/4","1과 1/3"],0,"어떤 수 = 3/2 × 2/3 = 1입니다."],
["f4","분수의 나눗셈","응용","비교","계산 결과가 가장 큰 것은?",["1/2 ÷ 1/4","1/2 ÷ 1/2","1/2 ÷ 1","1/2 ÷ 2"],0,"각각 2, 1, 1/2, 1/4이므로 첫 번째가 가장 큽니다."],
["d1","소수의 나눗셈","기본","계산","4.8 ÷ 0.6은?",["0.8","8","80","2.88"],1,"두 수에 10을 곱해 48 ÷ 6 = 8입니다."],
["d2","소수의 나눗셈","응용","문장제","물 7.5 L를 병 하나에 0.5 L씩 담으면 몇 병인가요?",["10","12","15","20"],2,"7.5 ÷ 0.5 = 75 ÷ 5 = 15병입니다."],
["d3","소수의 나눗셈","사고력","추론","어떤 수를 0.4로 나누었더니 3.5입니다. 어떤 수일까요?",["0.14","1.4","8.75","14"],1,"어떤 수 = 3.5 × 0.4 = 1.4입니다."],
["d4","소수의 나눗셈","응용","계산","12.6 ÷ 0.3을 바르게 계산한 것은?",["126 ÷ 3 = 42","12.6 ÷ 3 = 4.2","126 ÷ 30 = 4.2","1.26 ÷ 3 = 0.42"],0,"두 수에 10을 곱해 126 ÷ 3 = 42입니다."],
["r1","비와 비율","기본","개념","빨간 구슬 3개, 파란 구슬 5개일 때 빨간 구슬과 파란 구슬의 비는?",["5:3","3:5","3:8","5:8"],1,"비교하는 순서대로 쓰므로 3:5입니다."],
["r2","비와 비율","응용","비율","40명 중 10명이 안경을 썼습니다. 비율은 몇 %인가요?",["10%","20%","25%","40%"],2,"10 ÷ 40 = 0.25이므로 25%입니다."],
["r3","비와 비율","사고력","추론","남학생:여학생이 2:3이고 모두 25명입니다. 여학생은?",["10명","12명","15명","18명"],2,"전체 5부분 중 한 부분은 5명이고 여학생은 3부분인 15명입니다."],
["r4","비와 비율","응용","비교","비율이 가장 큰 것은?",["1/4","0.3","28%","0.29"],1,"각각 25%, 30%, 28%, 29%이므로 0.3이 가장 큽니다."],
["c1","원의 넓이","기본","계산","반지름 3 cm인 원의 넓이는? (원주율 3.14)",["9.42","18.84","28.26","37.68"],2,"3 × 3 × 3.14 = 28.26 cm²입니다."],
["c2","원의 넓이","응용","계산","지름 10 cm인 원의 넓이는? (원주율 3.14)",["31.4","50","78.5","314"],2,"반지름은 5 cm이므로 5 × 5 × 3.14 = 78.5 cm²입니다."],
["c3","원의 넓이","사고력","추론","원의 반지름이 2배가 되면 넓이는 몇 배가 되나요?",["2배","3배","4배","8배"],2,"넓이는 반지름의 제곱에 비례하므로 4배입니다."],
["c4","원의 넓이","응용","문장제","반지름 4 m인 원 모양 화단의 넓이는? (원주율 3)",["12","24","48","64"],2,"4 × 4 × 3 = 48 m²입니다."],
["v1","직육면체의 부피","기본","계산","가로 4 cm, 세로 3 cm, 높이 5 cm인 직육면체의 부피는?",["12","20","60","80"],2,"4 × 3 × 5 = 60 cm³입니다."],
["v2","직육면체의 부피","응용","계산","모서리가 2 cm인 정육면체의 부피는?",["6","8","12","16"],1,"2 × 2 × 2 = 8 cm³입니다."],
["v3","직육면체의 부피","사고력","추론","직육면체의 가로만 2배로 늘리면 부피는?",["절반","2배","4배","변하지 않음"],1,"가로만 2배가 되므로 부피도 2배입니다."],
["v4","직육면체의 부피","응용","계산","부피 120 cm³, 가로 6 cm, 세로 4 cm인 직육면체의 높이는?",["4","5","6","8"],1,"120 ÷ (6 × 4) = 5 cm입니다."],
["p1","비례식과 비례배분","기본","계산","2:3 = 8:□에서 □는?",["10","12","14","16"],1,"2가 8이 되려면 4배이므로 3도 4배인 12입니다."],
["p2","비례식과 비례배분","응용","비례배분","사탕 30개를 2:3으로 나눌 때 큰 쪽은 몇 개인가요?",["12","15","18","20"],2,"전체 5부분 중 한 부분은 6개이므로 큰 쪽은 18개입니다."],
["p3","비례식과 비례배분","사고력","추론","두 수의 비가 4:5이고 작은 수가 28이면 큰 수는?",["30","32","35","40"],2,"4부분이 28이므로 한 부분은 7, 큰 수는 35입니다."],
["p4","비례식과 비례배분","응용","계산","3:7 = □:21에서 □는?",["6","9","12","15"],1,"7이 21이 되려면 3배이므로 3도 3배인 9입니다."],

["f5","분수의 나눗셈","응용","계산","5/6 ÷ 5/12의 값은?",["1/2","1","2","5/2"],2,"나누는 수 5/12의 역수 12/5를 곱합니다. 5/6 × 12/5에서 5끼리 약분하면 12/6 = 2입니다."],
["f6","분수의 나눗셈","사고력","문장제","길이가 1과 1/5 m인 끈을 3/10 m씩 자르려고 합니다. 만들 수 있는 조각 수는?",["3","4","5","6"],1,"1과 1/5를 가분수 6/5로 바꿉니다. 6/5 ÷ 3/10 = 6/5 × 10/3 = 4이므로 4조각입니다."],
["d5","소수의 나눗셈","응용","계산","6.4 ÷ 0.08은?",["0.8","8","80","800"],2,"나누는 수를 자연수로 만들기 위해 두 수에 100을 곱합니다. 640 ÷ 8 = 80입니다."],
["d6","소수의 나눗셈","사고력","추론","어떤 수를 0.7로 나누었더니 1.2입니다. 어떤 수일까요?",["0.084","0.84","1.9","8.4"],1,"나누어지는 수를 구하려면 몫과 나누는 수를 곱합니다. 1.2 × 0.7 = 0.84입니다."],
["r5","비와 비율","응용","비의 간단한 표현","사과와 배의 수의 비가 12:18일 때, 가장 간단한 자연수의 비는?",["2:3","3:2","4:6","6:9"],0,"12와 18의 최대공약수 6으로 두 항을 나눕니다. 12:18 = 2:3입니다."],
["r6","비와 비율","사고력","백분율","80개의 문제 중 15%에 해당하는 문제는 몇 개인가요?",["8개","10개","12개","15개"],2,"15%는 0.15입니다. 80 × 0.15 = 12이므로 12개입니다."],
["c5","원의 넓이","응용","계산","반지름이 6 cm인 반원의 넓이는? (원주율 3)",["18","27","54","108"],2,"원의 넓이는 6 × 6 × 3 = 108 cm²입니다. 반원은 원의 절반이므로 108 ÷ 2 = 54 cm²입니다."],
["c6","원의 넓이","사고력","비교","원의 반지름이 3배가 되면 원의 넓이는 처음의 몇 배가 되나요?",["3배","6배","9배","12배"],2,"원의 넓이는 반지름 × 반지름 × 원주율입니다. 반지름이 3배가 되면 3 × 3 = 9배가 됩니다."],
["v5","직육면체의 부피","응용","계산","밑면의 넓이가 24 cm²이고 높이가 3 cm인 직육면체의 부피는?",["8","27","72","96"],2,"직육면체의 부피는 밑면의 넓이 × 높이입니다. 24 × 3 = 72 cm³입니다."],
["v6","직육면체의 부피","사고력","추론","부피가 36 cm³인 직육면체의 가로가 2 cm, 세로가 3 cm라면 높이는?",["3 cm","4 cm","5 cm","6 cm"],3,"높이 = 부피 ÷ (가로 × 세로)입니다. 36 ÷ (2 × 3) = 6이므로 정답은 6 cm입니다."],
["p5","비례식과 비례배분","응용","비례식","5:8 = 15:□에서 □에 알맞은 수는?",["18","20","24","30"],2,"5가 15가 되려면 3배입니다. 같은 비율을 유지하려면 8도 3배 해야 하므로 24입니다."],
["p6","비례식과 비례배분","사고력","비례배분","48을 1:3으로 나누어 작은 수를 구하면?",["8","12","16","36"],1,"비의 합은 1+3=4입니다. 한 부분은 48÷4=12이므로 작은 수는 12입니다."],
["f7","분수의 나눗셈","기본","계산","2/3 ÷ 4/5의 값은?",["5/6","6/5","8/15","1과 1/2"],0,"나누는 수 4/5의 역수 5/4를 곱합니다. 2/3 × 5/4 = 10/12 = 5/6입니다."],
["d7","소수의 나눗셈","기본","계산","3.75 ÷ 1.5의 값은?",["0.25","2.5","25","5.25"],1,"두 수에 10을 곱하면 37.5 ÷ 15입니다. 15 × 2.5 = 37.5이므로 답은 2.5입니다."],
["r7","비와 비율","기본","개념","전체 50명 중 20명의 비율을 백분율로 나타내면?",["20%","30%","40%","50%"],2,"20 ÷ 50 = 0.4이고, 백분율로 나타내면 40%입니다."],
["c7","원의 넓이","기본","계산","반지름이 2 cm인 원의 넓이는? (원주율 3.14)",["6.28","12.56","25.12","3.14"],1,"2 × 2 × 3.14 = 12.56 cm²입니다."],
["v7","직육면체의 부피","기본","계산","가로 5 cm, 세로 2 cm, 높이 4 cm인 직육면체의 부피는?",["11","20","40","80"],2,"5 × 2 × 4 = 40 cm³입니다."],
["p7","비례식과 비례배분","기본","비례식","4:5 = 20:□에서 □에 알맞은 수는?",["15","20","25","30"],2,"4가 20이 되려면 5배입니다. 5도 5배 하므로 25입니다."]
] as [string,string,string,string,string,string[],number,string][]).map(x=>({id:x[0],unit:x[1],level:x[2],kind:x[3],prompt:x[4],choices:x[5],answer:x[6],explain:x[7]}));
mathBank.push(
{id:"f8",unit:"분수의 나눗셈",level:"사고력",kind:"문장제",prompt:"주스 3/4 L를 컵 하나에 1/8 L씩 따르면 몇 컵을 채울 수 있나요?",choices:["4컵","5컵","6컵","8컵"],answer:2,explain:"3/4 ÷ 1/8 = 3/4 × 8 = 6이므로 6컵입니다."},
{id:"d8",unit:"소수의 나눗셈",level:"사고력",kind:"추론",prompt:"어떤 수를 0.4로 나누었더니 2.5입니다. 그 수를 0.2로 나누면 얼마인가요?",choices:["2","4","5","10"],answer:2,explain:"어떤 수는 2.5 × 0.4 = 1입니다. 따라서 1 ÷ 0.2 = 5입니다."},
{id:"r8",unit:"비와 비율",level:"사고력",kind:"비교",prompt:"전체 80개 중 28개가 빨간색입니다. 빨간색이 아닌 것의 비율은 몇 %인가요?",choices:["35%","45%","65%","72%"],answer:2,explain:"빨간색이 아닌 것은 52개입니다. 52 ÷ 80 = 0.65이므로 65%입니다."},
{id:"c8",unit:"원의 넓이",level:"사고력",kind:"추론",prompt:"반지름이 4 cm인 원의 넓이는 원주율 3으로 계산합니다. 반지름을 2배로 하면 넓이는 얼마인가요?",choices:["48 cm²","96 cm²","144 cm²","192 cm²"],answer:3,explain:"처음 넓이는 4×4×3=48 cm²입니다. 반지름이 2배면 넓이는 4배이므로 192 cm²입니다."},
{id:"v8",unit:"직육면체의 부피",level:"사고력",kind:"문장제",prompt:"가로 4 cm, 세로 3 cm, 높이 2 cm인 상자 3개의 부피를 모두 더하면 얼마인가요?",choices:["24 cm³","36 cm³","48 cm³","72 cm³"],answer:3,explain:"상자 하나의 부피는 4×3×2=24 cm³입니다. 3개이므로 72 cm³입니다."},
{id:"p8",unit:"비례식과 비례배분",level:"사고력",kind:"비례배분",prompt:"연필 56자루를 두 모둠에 3:5로 나누어 줍니다. 더 많이 받는 모둠은 몇 자루를 받나요?",choices:["21자루","28자루","35자루","40자루"],answer:2,explain:"비의 합은 8이고 한 부분은 56÷8=7입니다. 더 많이 받는 모둠은 5부분이므로 35자루입니다."}
);
type MathAttempt={id:string;date:string;unit:string;score:number;total:number;wrong:string[];questionIds:string[]};
const MATH_KEY="baeeumon-math-history-v1";
function MathLearningRoom(){
 const units=["전체 단원",...Array.from(new Set(mathBank.map(q=>q.unit)))];
 const [unit,setUnit]=useState("전체 단원"),[level,setLevel]=useState("전체"),[count,setCount]=useState(10);
 const [quiz,setQuiz]=useState<MQ[]>([]),[qi,setQi]=useState(0),[picked,setPicked]=useState<number|null>(null),[confirmed,setConfirmed]=useState(false),[finished,setFinished]=useState(false),[given,setGiven]=useState<number[]>([]);
 const [seconds,setSeconds]=useState(300),[timerOn,setTimerOn]=useState(false),[history,setHistory]=useState<MathAttempt[]>([]),[wrongIds,setWrongIds]=useState<string[]>([]),[finishedScore,setFinishedScore]=useState<number|null>(null);
 useEffect(()=>{try{const v=localStorage.getItem(MATH_KEY);if(v)setHistory(JSON.parse(v) as MathAttempt[]);}catch{setHistory([]);}},[]);
 useEffect(()=>{if(!timerOn||finished)return;const t=window.setInterval(()=>setSeconds(s=>Math.max(0,s-1)),1000);return()=>window.clearInterval(t);},[timerOn,finished]);
 const pool=mathBank.filter(q=>(unit==="전체 단원"||q.unit===unit)&&(level==="전체"||q.level===level));
 const current=quiz[qi],score=given.reduce((n,v,i)=>n+(v===quiz[i]?.answer?1:0),0),right=history.reduce((n,h)=>n+h.score,0),total=history.reduce((n,h)=>n+h.total,0);
 function save(a:number[],items:MQ[]){const wrong=items.filter((q,i)=>a[i]!==q.answer).map(q=>q.id);setWrongIds(wrong);const h:MathAttempt={id:Date.now().toString(),date:new Date().toLocaleString("ko-KR"),unit,score:a.reduce((n,v,i)=>n+(v===items[i].answer?1:0),0),total:items.length,wrong,questionIds:items.map(q=>q.id)};const next=[h,...history].slice(0,100);setHistory(next);localStorage.setItem(MATH_KEY,JSON.stringify(next));const n=Number(localStorage.getItem("baeeumon-completed")||"0")+1;localStorage.setItem("baeeumon-completed",String(n));window.dispatchEvent(new Event("baeeumon-completed"));}
 function start(wrongOnly=false){const base=wrongOnly?mathBank.filter(q=>wrongIds.includes(q.id)):pool;const list=[...base].sort(()=>Math.random()-.5).slice(0,wrongOnly?wrongIds.length:Math.min(count,base.length));if(!list.length)return;setQuiz(list);setQi(0);setPicked(null);setConfirmed(false);setFinished(false);setGiven([]);setFinishedScore(null);setSeconds(Math.max(180,list.length*45));setTimerOn(true);}
 function submit(){if(picked===null)return;setGiven(a=>{const b=[...a];b[qi]=picked;return b;});setConfirmed(true);}
 function finish(){const a=Array.from({length:quiz.length},(_,i)=>given[i]??-1);const final=a.reduce((n,v,i)=>n+(v===quiz[i].answer?1:0),0);setGiven(a);setFinishedScore(final);setTimerOn(false);setFinished(true);save(a,quiz);}
  useEffect(()=>{if(seconds===0&&timerOn&&!finished&&quiz.length>0)finish();},[seconds,timerOn,finished,quiz,given]);
 function next(){const a=[...given];a[qi]=picked??-1;if(qi===quiz.length-1){const final=a.reduce((n,v,i)=>n+(v===quiz[i].answer?1:0),0);setGiven(a);setFinishedScore(final);setTimerOn(false);setFinished(true);save(a,quiz);}else{setGiven(a);setQi(q=>q+1);setPicked(null);setConfirmed(false);}}
 const pct=total?Math.round(right/total*100):0;
 const stats=units.slice(1).map(u=>{const qs=history.flatMap(h=>h.questionIds.map((id,i)=>({q:mathBank.find(x=>x.id===id),ok:!h.wrong.includes(id)}))).filter(x=>x.q?.unit===u);return {unit:u,n:qs.length,rate:qs.length?Math.round(qs.filter(x=>x.ok).length/qs.length*100):0};}).filter(x=>x.n).sort((a,b)=>a.rate-b.rate);
 return <div className="math-room">
 <div className="room-heading"><div><span className="eyebrow">MATH LEARNING</span><h2>수학 학습실</h2><p>개념을 이해하고 다양한 문제를 풀며 수학적 사고력을 키워요.</p></div><span className="room-level">초등 6학년 · 기본~도전</span></div>
 <div className="math-overview"><div><small>누적 학습</small><strong>{history.length}회</strong></div><div><small>누적 정답률</small><strong>{pct}%</strong></div><div><small>문제 은행</small><strong>{mathBank.length}문제</strong></div></div>
 <section className="math-settings"><div className="math-setting-head"><div><span className="eyebrow">CUSTOM PRACTICE</span><h3>나에게 맞는 문제 만들기</h3></div></div><label>학습 단원</label><div className="math-pills">{units.map(u=><button key={u} className={unit===u?"active":""} onClick={()=>setUnit(u)}>{u}</button>)}</div><label>문제 난이도</label><div className="math-pills">{["전체","기본","응용","사고력"].map(l=><button key={l} className={level===l?"active":""} onClick={()=>setLevel(l)}>{l}</button>)}</div><div className="math-setting-bottom"><label>문제 수 <select value={count} onChange={e=>setCount(Number(e.target.value))}><option value={5}>5문제</option><option value={10}>10문제</option><option value={20}>20문제</option><option value={50}>50문제</option></select></label><span>선택한 조건의 문제 {pool.length}개</span><button className="primary" disabled={!pool.length} onClick={()=>start()}>시험 시작하기 →</button></div></section>
 {quiz.length===0?<section className="math-intro"><div className="math-symbol">∑</div><h3>오늘의 수학 도전을 시작해 볼까요?</h3><p>단원과 난이도를 고르면 문제를 무작위로 출제해요. 답을 제출하면 풀이 과정을 확인할 수 있어요.</p><div className="math-type-grid"><div><b>01</b><strong>기본 계산</strong><span>핵심 개념과 계산 연습</span></div><div><b>02</b><strong>실생활 응용</strong><span>문장제와 상황 해결</span></div><div><b>03</b><strong>사고력 도전</strong><span>비교와 추론</span></div></div></section>:<section className="english-panel math-quiz-panel"><div className="english-panel-head"><div><span className="eyebrow">MATH QUIZ · {current?.unit}</span><h3>{finished?"학습 결과":"문제 "+(qi+1)+" / "+quiz.length}</h3></div><span className="english-timer">⏱ {Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</span></div>
 {seconds===0&&!finished?<div className="answer-explanation wrong"><strong>시간이 끝났어요.</strong><p>지금까지 제출한 답으로 결과를 확인해요.</p><button className="primary" onClick={finish}>결과 확인하기</button></div>:null}
 {finished?<div className="result-panel"><div className="result-mark">✓</div><h3>수학 학습을 마쳤어요!</h3><div className="result-score">{finishedScore??score}<small> / {quiz.length} 정답</small></div><p>{Math.round((finishedScore??score)/quiz.length*100)}% 정답률 · 결과가 저장됐어요.</p><div className="result-actions"><button className="primary" onClick={()=>start()}>같은 조건으로 다시 풀기</button>{wrongIds.length>0?<button className="secondary-action" onClick={()=>start(true)}>오답만 다시 풀기 ({wrongIds.length})</button>:null}</div><div className="math-review-list">{quiz.map((q,i)=><div key={q.id}><strong>{i+1}. {q.unit} · {q.level}</strong><p>{q.prompt}</p><span className={given[i]===q.answer?"math-right":"math-wrong"}>{given[i]===q.answer?"정답":"오답 또는 미응답"} · 정답: {q.choices[q.answer]}</span><small>{q.explain}</small></div>)}</div></div>:current&&seconds>0?<><div className="english-progress"><span>{current.level} · {current.kind}</span><div><i style={{width:((qi+1)/quiz.length*100)+"%"}}/></div><b>{qi+1}/{quiz.length}</b></div><div className="math-concept-note"><strong>핵심 개념</strong><span>{current.unit==="분수의 나눗셈"?"나누는 수를 역수로 바꾸어 곱해요.":current.unit==="소수의 나눗셈"?"나누는 수를 자연수로 만들도록 두 수에 같은 10의 거듭제곱을 곱해요.":current.unit==="비와 비율"?"비교하는 순서를 지키고, 비율은 기준량으로 비교하는 양을 나누어요.":current.unit==="원의 넓이"?"원의 넓이는 반지름 × 반지름 × 원주율이에요.":current.unit==="직육면체의 부피"?"부피는 밑면의 넓이 × 높이, 또는 가로 × 세로 × 높이예요.":"비례식은 같은 수를 곱하거나 나누어도 비율이 유지돼요."}</span></div><h4 className="math-question">{current.prompt}</h4>{current.unit==="원의 넓이"?<div className="math-diagram"><svg viewBox="0 0 320 150" role="img" aria-label="원의 반지름을 나타낸 그림"><circle cx="150" cy="75" r="52" fill="#edf6f1" stroke="#398a70" strokeWidth="2.5"/><line x1="150" y1="75" x2="202" y2="75" stroke="#c58b61" strokeWidth="2.5"/><circle cx="150" cy="75" r="3" fill="#398a70"/><text x="174" y="65" fill="#9a704d" fontSize="12">반지름</text></svg></div>:current.unit==="직육면체의 부피"?<div className="math-diagram"><svg viewBox="0 0 320 155" role="img" aria-label="가로, 세로, 높이를 표시한 직육면체 그림"><path d="M65 55 L190 55 L245 25 L120 25 Z M65 55 L65 125 L190 125 L190 55 M190 55 L245 25 L245 95 L190 125 M65 125 L120 95 L245 95" fill="#edf3fb" stroke="#6f88b7" strokeWidth="2.2"/><text x="112" y="145" fill="#536b9a" fontSize="11">가로</text><text x="215" y="115" fill="#536b9a" fontSize="11">높이</text><text x="205" y="20" fill="#536b9a" fontSize="11">세로</text></svg></div>:null}<div className="korean-choices">{current.choices.map((x,i)=><button key={i} disabled={confirmed} className={"korean-choice"+(picked===i?" selected":"")+(confirmed&&i===current.answer?" correct":"")+(confirmed&&picked===i&&picked!==current.answer?" incorrect":"")} onClick={()=>setPicked(i)}><span>{i+1}</span>{x}{confirmed&&i===current.answer?<b>정답</b>:null}</button>)}</div>{confirmed?<div className={"answer-explanation "+(picked===current.answer?"right":"wrong")}><strong>{picked===current.answer?"정답이에요!":"풀이를 확인해 봐요."}</strong><p>{current.explain}</p><button className="primary" onClick={next}>{qi===quiz.length-1?"결과 확인하기":"다음 문제 →"}</button></div>:<button className="primary korean-submit" disabled={picked===null} onClick={submit}>답안 확인하기</button>}</>:null}</section>}
 <section className="math-records"><div className="record-card"><div className="record-card-head"><div><span className="eyebrow">MY MATH PROGRESS</span><h3>최근 학습 기록</h3></div><span>{history.length}회</span></div>{history.length?history.slice(0,10).map(h=><div className="attempt-row" key={h.id}><span>{h.date} · {h.unit}</span><strong>{h.score}/{h.total}점</strong><small>{Math.round(h.score/h.total*100)}%</small></div>):<p className="empty-record">시험을 완료하면 기록이 저장돼요.</p>}</div><div className="record-card"><div className="record-card-head"><div><span className="eyebrow">WEAK UNIT ANALYSIS</span><h3>단원별 정답률</h3></div></div>{stats.length?stats.map(s=><div className="type-stat" key={s.unit}><div><span>{s.unit}</span><strong>{s.rate}%</strong></div><div className="type-track"><div style={{width:s.rate+"%"}}/></div></div>):<p className="empty-record">문제를 풀면 취약 단원을 분석해요.</p>}</div></section>
 <p className="record-note">문제는 미리 만든 학습 자료에서 무작위로 출제돼요. 학습 기록은 이 브라우저에 저장됩니다.</p></div>;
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

        {active === "국어" ? <KoreanLearningRoom /> : active === "영어" ? <EnglishLearningRoom /> : active === "수학" ? <MathLearningRoom /> : <>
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
              <div className="question-meta"><span>학습 · 확인 문제</span><span>1 / 1</span></div>
              <h3>{currentQuestion.q}</h3>
              <div className="choices">{currentQuestion.choices.map((choice, index) => <button key={choice} className={answer === index ? "choice chosen" : "choice"} onClick={() => { setAnswer(index); setDone(false); }}><span>{index + 1}</span>{choice}</button>)}</div>
              {!done ? <button className="primary submit" disabled={answer === null} onClick={finishLesson}>답안 제출하기</button> : (
                <div className="feedback"><strong>{answer === currentQuestion.answer ? "정답이에요! 잘했어요." : "괜찮아요. 해설을 확인해 봐요."}</strong><p>{currentQuestion.explain}</p><button onClick={resetLesson}>다시 풀기</button></div>
              )}
            </div>
          )}
        </section>
        <footer>배움ON <span>·</span> 매일 한 걸음, 스스로 배우는 힘 <span>·</span> <a href="/privacy">개인정보 및 기록 안내</a><span className="footer-note">학습 기록은 현재 사용 중인 브라우저에 저장됩니다.</span></footer>
        </>}
      </section>
    </main>
  );
}
