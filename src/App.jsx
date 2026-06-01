/** @jsxImportSource @emotion/react */
import { useEffect } from "react";
import { css, Global } from "@emotion/react";
import { RecoilRoot, useRecoilValue } from "recoil";
import { pageAtom, themeAtom } from "./store/Atoms";
import Header from "./components/Header";
import StageCard from "./components/StageCard";
import SkinPage from "./components/SkinPage";
import ProblemPage from "./components/ProblemPage";

const globalStyles = css`
  :root {
    --bg: #f9f8f6;
    --bg2: #f0efe9;
    --bg3: #e4e3dc;
    --card: #ffffff;
    --text: #1a1a18;
    --text2: #5a5a55;
    --text3: #9a9a93;
    --border: rgba(0, 0, 0, 0.07);
    --border2: rgba(0, 0, 0, 0.13);
    --green: #1d9e75;
    --green-dark: #0f6e56;
    --green-dim: #e1f5ee;
    --coin: #ef9f27;
    --coin-dim: #fdf3e3;
    --coin-text: #7a4f08;
    --font-ui: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --font-code: "SF Mono", "Fira Mono", "Consolas", monospace;
  }
  [data-theme="dark"] {
    --bg: #161614;
    --bg2: #1f1f1c;
    --bg3: #2a2a26;
    --card: #1f1f1c;
    --text: #eeecea;
    --text2: #888880;
    --text3: #555550;
    --border: rgba(255, 255, 255, 0.07);
    --border2: rgba(255, 255, 255, 0.13);
    --green-dim: #0a2e22;
    --coin-dim: #2a1e08;
    --coin-text: #ef9f27;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-ui);
    transition:
      background 0.2s,
      color 0.2s;
  }
`;

const root = css`
  min-height: 100vh;
  background: var(--bg);
`;

const main = css`
  padding: 2.5rem 1.5rem;
  max-width: 960px;
  margin: 0 auto;
`;

function AppInner() {
  const page = useRecoilValue(pageAtom);
  const theme = useRecoilValue(themeAtom);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  if (page === "skin") return <SkinPage />;
  if (page === "problem") return <ProblemPage />;

  return (
    <div css={root}>
      <Header />
      <div css={main}>
        <StageCard />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RecoilRoot>
      <Global styles={globalStyles} />
      <AppInner />
    </RecoilRoot>
  );
}
