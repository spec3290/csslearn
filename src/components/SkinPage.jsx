/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useRecoilState, useSetRecoilState } from "recoil";
import { selectedSkinAtom, pageAtom } from "../store/Atoms";
import { SKINS } from "../data/skins";

const root = css`
  min-height: 100vh;
  background: var(--bg);
`;

const header = css`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 20px;
  border-bottom: 0.5px solid var(--border);
  background: var(--card);
`;

const backBtn = css`
  width: 30px;
  height: 30px;
  border-radius: 7px;
  border: 0.5px solid var(--border2);
  background: var(--bg2);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 13px;
  color: var(--text);
  &:hover {
    border-color: var(--green);
  }
`;

const pageTitle = css`
  font-size: 15px;
  font-weight: 600;
  font-family: var(--font-ui);
  color: var(--text);
`;

const body = css`
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const previewWrap = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
`;

const previewChar = css`
  width: 64px;
  height: 64px;
  border-radius: 12px;
  border: 2px solid var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  background: var(--bg2);
`;

const previewLabel = css`
  font-size: 11px;
  color: var(--text3);
  font-family: var(--font-ui);
`;

const sectionLabel = css`
  font-size: 10px;
  color: var(--text3);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-weight: 500;
  margin-bottom: 10px;
`;

const skinGrid = css`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
`;

const skinItem = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 4px;
  border-radius: 10px;
  border: 0.5px solid var(--border2);
  background: var(--card);
  cursor: pointer;
  &:hover {
    border-color: var(--green);
  }
`;

const skinItemSelected = css`
  border: 2px solid var(--green);
`;

const skinItemLocked = css`
  opacity: 0.38;
  cursor: not-allowed;
  &:hover {
    border-color: var(--border2);
  }
`;

const skinEmoji = css`
  font-size: 22px;
`;
const skinName = css`
  font-size: 10px;
  color: var(--text3);
  font-family: var(--font-ui);
`;
const skinCost = css`
  font-size: 10px;
  color: var(--coin-text);
  font-weight: 500;
`;

export default function SkinPage() {
  const [selectedSkin, setSelectedSkin] = useRecoilState(selectedSkinAtom);
  const setPage = useSetRecoilState(pageAtom);

  const unlocked = SKINS.map((s, i) => ({ ...s, i })).filter((s) => s.unlocked);
  const locked = SKINS.map((s, i) => ({ ...s, i })).filter((s) => !s.unlocked);

  return (
    <div css={root}>
      <div css={header}>
        <button css={backBtn} onClick={() => setPage("main")}>
          ←
        </button>
        <span css={pageTitle}>스킨 변경</span>
      </div>
      <div css={body}>
        <div css={previewWrap}>
          <div css={previewChar}>{SKINS[selectedSkin].emoji}</div>
          <span css={previewLabel}>현재 스킨</span>
        </div>
        <div>
          <div css={sectionLabel}>보유 중</div>
          <div css={skinGrid}>
            {unlocked.map((s) => (
              <div
                key={s.i}
                css={[skinItem, s.i === selectedSkin && skinItemSelected]}
                onClick={() => setSelectedSkin(s.i)}
              >
                <span css={skinEmoji}>{s.emoji}</span>
                <span css={skinName}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div css={sectionLabel}>잠금 해제 필요</div>
          <div css={skinGrid}>
            {locked.map((s) => (
              <div key={s.i} css={[skinItem, skinItemLocked]}>
                <span css={skinEmoji}>{s.emoji}</span>
                <span css={skinCost}>{s.cost} coins</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
