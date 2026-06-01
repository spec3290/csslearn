/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useRecoilValue, useSetRecoilState, useRecoilState } from "recoil";
import {
  coinsAtom,
  selectedSkinAtom,
  completedStagesAtom,
  completedStageIdsAtom,
  pageAtom,
  themeAtom,
} from "../store/Atoms";
import { SKINS } from "../data/skins";

const header = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 20px;
  border-bottom: 0.5px solid var(--border);
  background: var(--card);
`;

const logo = css`
  font-family: var(--font-ui);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--text);
  span {
    color: var(--green);
  }
`;

const right = css`
  display: flex;
  gap: 7px;
  align-items: center;
`;

const chip = css`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 500;
  font-family: var(--font-ui);
  border: 0.5px solid var(--border2);
  background: var(--bg2);
  color: var(--text);
`;

const dot = (color) => css`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${color};
`;

const skinBtn = css`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 0.5px solid var(--border2);
  background: var(--bg2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
  &:hover {
    border-color: var(--green);
  }
`;

const toggleWrap = css`
  width: 36px;
  height: 20px;
  border-radius: 99px;
  background: var(--bg3);
  border: 0.5px solid var(--border2);
  position: relative;
  cursor: pointer;
  transition: background 0.2s;
`;

const toggleOn = css`
  background: var(--green);
`;

const knob = (isDark) => css`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  position: absolute;
  top: 3px;
  left: ${isDark ? "19px" : "3px"};
  transition: left 0.18s;
`;

export default function Header() {
  const coins = useRecoilValue(coinsAtom);
  const completedStages = useRecoilValue(completedStagesAtom);
  const completedStageIds = useRecoilValue(completedStageIdsAtom);
  const selectedSkin = useRecoilValue(selectedSkinAtom);
  const setPage = useSetRecoilState(pageAtom);
  const [theme, setTheme] = useRecoilState(themeAtom);

  const level = Math.floor(Math.max(completedStages, completedStageIds.length) / 2) + 1;
  const isDark = theme === "dark";

  return (
    <div css={header}>
      <span css={logo}>
        css<span>learn</span>
      </span>
      <div css={right}>
        <div css={chip}>
          <span css={dot("#EF9F27")} />
          {coins} coins
        </div>
        <div css={chip}>
          <span css={dot("#1D9E75")} />
          Lv. {level}
        </div>
        <button css={skinBtn} onClick={() => setPage("skin")}>
          {SKINS[selectedSkin].emoji}
        </button>
        <div
          css={[toggleWrap, isDark && toggleOn]}
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          <div css={knob(isDark)} />
        </div>
      </div>
    </div>
  );
}
