export const STAGES = [
  {
    id: 1,
    topic: "basics",
    title: "color & background",
    reward: 10,
    description:
      "box의 배경색을 #1D9E75로, 글자색을 흰색으로 바꿔보세요.",
    html: `<div class="box">csslearn</div>`,
    answerCss: `.box { background-color: #1D9E75; color: white; }`,
    hint: "background-color와 color 속성을 사용해보세요.",
  },
  {
    id: 2,
    topic: "basics",
    title: "box model",
    reward: 15,
    description: "box에 padding 20px, border 2px solid #111을 적용해보세요.",
    html: `<div class="box">csslearn</div>`,
    answerCss: `.box { padding: 20px; border: 2px solid #111; }`,
    hint: "padding과 border 속성을 사용해보세요.",
  },
  {
    id: 3,
    topic: "basics",
    title: "display & visibility",
    reward: 20,
    description:
      ".hidden 요소를 화면에서 완전히 제거해보세요. 공간도 차지하지 않아야 합니다.",
    html: `<div class="box">보이는 요소</div>\n<div class="hidden">숨겨질 요소</div>\n<div class="box">보이는 요소</div>`,
    answerCss: `.hidden { display: none; }`,
    hint: "display: none을 사용해보세요.",
  },
  {
    id: 4,
    topic: "layout",
    title: "flexbox basic",
    reward: 25,
    description:
      ".container의 자식 요소들을 가로로 나열하고, 가운데 정렬해보세요.",
    html: `<div class="container">\n  <div class="item">A</div>\n  <div class="item">B</div>\n  <div class="item">C</div>\n</div>`,
    answerCss: `.container { display: flex; justify-content: center; }`,
    hint: "display: flex와 justify-content 속성을 사용해보세요.",
  },
  {
    id: 5,
    topic: "layout",
    title: "flexbox align",
    reward: 25,
    description:
      ".container의 자식 요소들을 양쪽 끝으로 배치하고, 세로 가운데 정렬해보세요.",
    html: `<div class="container" style="height:100px;border:1px solid #eee;">\n  <div class="item">Left</div>\n  <div class="item">Right</div>\n</div>`,
    answerCss: `.container { display: flex; justify-content: space-between; align-items: center; }`,
    hint: "justify-content: space-between과 align-items를 사용해보세요.",
  },
];

export const CSS_TOPICS = [
  {
    id: "basics",
    title: "CSS Basics",
    description: "색상, 배경, 박스 모델, 표시 방식처럼 화면을 구성하는 기본 속성",
  },
  {
    id: "layout",
    title: "Layout",
    description: "Flexbox를 중심으로 요소를 배치하고 정렬하는 레이아웃 속성",
  },
];
