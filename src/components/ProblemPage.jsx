import { useState, useRef } from "react";
import ShadowPreview from "./ShadowPreview";
import styled from "@emotion/styled";
import { useRecoilValue, useSetRecoilState, useRecoilState } from "recoil";
import {
  completedStagesAtom,
  completedStageIdsAtom,
  coinsAtom,
  pageAtom,
  selectedSkinAtom,
  selectedStageIdAtom,
  cssCodeMapAtom,
} from "../store/Atoms";
import { STAGES } from "../data/Stages";
import { SKINS } from "../data/skins";
import EditorModule from "react-simple-code-editor";
import { highlight, languages } from "prismjs/components/prism-core";
import "prismjs/components/prism-css";

const CodeEditor = EditorModule.default ?? EditorModule;

// ─── 헬퍼 ──────────────────────────────────────────────────────────────────

function injectSkin(text, skinEmoji) {
  return text.replaceAll("{{SKIN}}", skinEmoji);
}

// ─── 정답 판별 (react-shadow 기반) ──────────────────────────────────────────

function checkAnswer(shadowRootRef, stage) {
  try {
    const shadowRoot = shadowRootRef.current;
    if (!shadowRoot) return false;

    const tempSheet = new CSSStyleSheet();
    tempSheet.replaceSync(stage.answerCss);

    for (const rule of tempSheet.cssRules) {
      if (!(rule instanceof CSSStyleRule)) continue;
      const selector = rule.selectorText;
      const answerProps = rule.style;

      const el = shadowRoot.querySelector(selector);
      if (!el) return false;

      const answerEl = document.createElement("div");
      answerEl.style.cssText = answerProps.cssText;
      shadowRoot.appendChild(answerEl);
      const answerComputed = getComputedStyle(answerEl);
      const userComputed = getComputedStyle(el);

      let allMatch = true;
      for (let i = 0; i < answerProps.length; i++) {
        const prop = answerProps[i];
        if (answerComputed[prop] !== userComputed[prop]) {
          allMatch = false;
          break;
        }
      }
      shadowRoot.removeChild(answerEl);
      if (!allMatch) return false;
    }
    return true;
  } catch {
    return false;
  }
}

// ─── styled 컴포넌트 ────────────────────────────────────────────────────────

const PageRoot = styled.div`
  font-family: var(--font-ui);
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  overflow: hidden;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem 1.5rem;
  border-bottom: 0.5px solid var(--border);
  background: var(--card);
  flex-shrink: 0;
`;

const TopLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const BackBtn = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 0.5px solid var(--border2);
  background: var(--bg2);
  cursor: pointer;
  font-size: 13px;
  color: var(--text);
  &:hover {
    border-color: var(--green);
  }
`;

const StageLabel = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
`;

const StageSub = styled.span`
  font-size: 11px;
  color: var(--text3);
  margin-left: 6px;
  font-weight: 400;
  font-family: var(--font-code);
`;

const TopRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const HintBtn = styled.button`
  padding: 5px 12px;
  border-radius: 6px;
  border: 0.5px solid var(--border2);
  background: var(--bg2);
  font-size: 12px;
  font-family: var(--font-ui);
  color: var(--text2);
  cursor: pointer;
  &:hover {
    border-color: var(--green);
    color: var(--text);
  }
`;

const SubmitBtn = styled.button`
  padding: 5px 16px;
  border-radius: 6px;
  border: none;
  background: var(--green);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font-ui);
  cursor: pointer;
  &:hover {
    background: var(--green-dark);
  }
  &:active {
    transform: scale(0.97);
  }
`;

const HintBanner = styled.div`
  padding: 0.65rem 1.5rem;
  background: ${({ theme }) => (theme === "dark" ? "#1e1a00" : "#fffbea")};
  border-bottom: 0.5px solid #f0e080;
  font-size: 12px;
  color: #7a6500;
  font-family: var(--font-ui);
  flex-shrink: 0;
`;

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
`;

const TopPanel = styled.div`
  height: 50%;
  display: flex;
  flex-direction: column;
  border-bottom: 0.5px solid var(--border);
  overflow: hidden;
`;

const DescBox = styled.div`
  padding: 0.875rem 1.25rem;
  border-bottom: 0.5px solid var(--border);
  background: var(--bg2);
  flex-shrink: 0;
`;

const DescTitle = styled.div`
  font-size: 10px;
  color: var(--text3);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  margin-bottom: 5px;
`;

const DescText = styled.div`
  font-size: 13px;
  color: var(--text2);
  line-height: 1.6;
`;

const HtmlBox = styled.div`
  padding: 0.6rem 1.25rem;
  border-bottom: 0.5px solid var(--border);
  background: var(--bg2);
  flex-shrink: 0;
`;

const HtmlLabel = styled.div`
  font-size: 10px;
  color: var(--text3);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  margin-bottom: 4px;
`;

const HtmlCode = styled.pre`
  font-size: 12px;
  font-family: var(--font-code);
  color: var(--text2);
  white-space: pre;
  overflow-x: auto;
  line-height: 1.5;
`;

const EditorHeader = styled.div`
  padding: 0.5rem 1.25rem;
  font-size: 10px;
  color: var(--text3);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  border-bottom: 0.5px solid var(--border);
  background: var(--bg2);
  flex-shrink: 0;
`;

const EditorWrap = styled.div`
  flex: 1;
  overflow-y: auto;
  background: var(--bg);
  & textarea {
    outline: none !important;
  }
`;

const BottomPanel = styled.div`
  height: 50%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const PreviewHeader = styled.div`
  padding: 0.5rem 1.25rem;
  font-size: 10px;
  color: var(--text3);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  border-bottom: 0.5px solid var(--border);
  background: var(--bg2);
  flex-shrink: 0;
`;

const PreviewBody = styled.div`
  flex: 1;
  overflow: auto;
  background: var(--card);
`;

const Toast = styled.div`
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%)
    translateY(${({ visible }) => (visible ? "0" : "16px")});
  opacity: ${({ visible }) => (visible ? 1 : 0)};
  transition: all 0.2s ease;
  padding: 10px 24px;
  border-radius: 8px;
  background: ${({ correct }) => (correct ? "#1D9E75" : "#e05a3a")};
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-ui);
  pointer-events: none;
  z-index: 100;
`;

// ─── 메인 컴포넌트 ───────────────────────────────────────────────────────────

export default function ProblemPage() {
  const completedStages = useRecoilValue(completedStagesAtom);
  const setCompletedStages = useSetRecoilState(completedStagesAtom);
  const [completedStageIds, setCompletedStageIds] =
    useRecoilState(completedStageIdsAtom);
  const selectedStageId = useRecoilValue(selectedStageIdAtom);
  const setCoins = useSetRecoilState(coinsAtom);
  const setPage = useSetRecoilState(pageAtom);
  const selectedSkin = useRecoilValue(selectedSkinAtom);
  const [cssCodeMap, setCssCodeMap] = useRecoilState(cssCodeMapAtom);

  const skinEmoji = SKINS[selectedSkin].emoji;
  const stage =
    STAGES.find((item) => item.id === selectedStageId) ??
    STAGES[completedStages] ??
    STAGES[0];
  const stageKey = String(stage.id);
  const alreadyCompleted =
    stage.id <= completedStages || completedStageIds.includes(stage.id);

  const injectedHtml = injectSkin(stage.html, skinEmoji);
  const injectedDesc = injectSkin(stage.description, skinEmoji);

  const cssCode = cssCodeMap[stageKey] ?? "";
  const [showHint, setShowHint] = useState(false);
  const [toast, setToast] = useState({
    visible: false,
    correct: false,
    message: "",
  });

  const shadowRootRef = useRef(null);

  function handleCssChange(code) {
    setCssCodeMap((prev) => ({ ...prev, [stageKey]: code }));
  }

  function showToast(correct, message) {
    setToast({ visible: true, correct, message });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2000);
  }

  function handleSubmit() {
    const correct = checkAnswer(shadowRootRef, stage);
    if (correct) {
      showToast(
        true,
        alreadyCompleted
          ? "이미 완료한 문제입니다"
          : `정답! +${stage.reward} coins`,
      );
      setTimeout(() => {
        if (!alreadyCompleted) {
          setCoins((c) => c + stage.reward);
          setCompletedStageIds((ids) =>
            ids.includes(stage.id) ? ids : [...ids, stage.id],
          );
          setCompletedStages((count) =>
            Math.max(count, completedStageIds.length + 1),
          );
        }
        setCssCodeMap((prev) => {
          const next = { ...prev };
          delete next[stageKey];
          return next;
        });
        setPage("main");
      }, 1800);
    } else {
      showToast(false, "아직 조건을 만족하지 못했어요");
    }
  }

  return (
    <PageRoot>
      <TopBar>
        <TopLeft>
          <BackBtn onClick={() => setPage("main")}>←</BackBtn>
          <StageLabel>
            {String(stage.id).padStart(2, "0")}. {stage.title}
            <StageSub>stage</StageSub>
          </StageLabel>
        </TopLeft>
        <TopRight>
          <HintBtn onClick={() => setShowHint((v) => !v)}>
            {showHint ? "힌트 닫기" : "💡 힌트"}
          </HintBtn>
          <SubmitBtn onClick={handleSubmit}>제출하기 →</SubmitBtn>
        </TopRight>
      </TopBar>

      {showHint && <HintBanner>💡 {stage.hint}</HintBanner>}

      <Layout>
        <TopPanel>
          <DescBox>
            <DescTitle>문제</DescTitle>
            <DescText>{injectedDesc}</DescText>
          </DescBox>
          <HtmlBox>
            <HtmlLabel>제공된 HTML</HtmlLabel>
            <HtmlCode>{stage.html}</HtmlCode>
          </HtmlBox>
          <EditorHeader>CSS 작성</EditorHeader>
          <EditorWrap>
            <CodeEditor
              value={cssCode}
              onValueChange={handleCssChange}
              highlight={(code) => highlight(code, languages.css, "css")}
              padding={16}
              style={{
                fontFamily: "var(--font-code)",
                fontSize: 13,
                lineHeight: 1.8,
                minHeight: "100%",
                color: "var(--text)",
                background: "var(--bg)",
              }}
              placeholder="여기에 CSS를 작성하세요..."
            />
          </EditorWrap>
        </TopPanel>

        <BottomPanel>
          <PreviewHeader>미리보기</PreviewHeader>
          <PreviewBody>
            <ShadowPreview
              html={injectedHtml}
              userCss={cssCode}
              shadowRootRef={shadowRootRef}
            />
          </PreviewBody>
        </BottomPanel>
      </Layout>

      <Toast visible={toast.visible ? 1 : 0} correct={toast.correct ? 1 : 0}>
        {toast.message}
      </Toast>
    </PageRoot>
  );
}
