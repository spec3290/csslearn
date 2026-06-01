import { atom } from "recoil";

// localStorage에서 초기값 로드하는 헬퍼
function localStorageEffect(key, defaultValue) {
  return ({ setSelf, onSet }) => {
    const saved = localStorage.getItem(key);
    if (saved != null) {
      try {
        setSelf(JSON.parse(saved));
      } catch {
        setSelf(defaultValue);
      }
    }
    onSet((newValue, _, isReset) => {
      if (isReset) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(newValue));
      }
    });
  };
}

export const coinsAtom = atom({
  key: "coins",
  default: 0,
  effects: [localStorageEffect("csslearn_coins", 0)],
});

export const completedStagesAtom = atom({
  key: "completedStages",
  default: 0,
  effects: [localStorageEffect("csslearn_completedStages", 0)],
});

export const completedStageIdsAtom = atom({
  key: "completedStageIds",
  default: [],
  effects: [localStorageEffect("csslearn_completedStageIds", [])],
});

export const selectedStageIdAtom = atom({
  key: "selectedStageId",
  default: 1,
});

export const selectedSkinAtom = atom({
  key: "selectedSkin",
  default: 0,
  effects: [localStorageEffect("csslearn_selectedSkin", 0)],
});

export const purchasedSkinIdsAtom = atom({
  key: "purchasedSkinIds",
  default: [],
  effects: [localStorageEffect("csslearn_purchasedSkinIds", [])],
});

export const pageAtom = atom({
  key: "page",
  default: "main", // "main" | "problem" | "skin"
});

// 스테이지별 작성 중인 CSS 코드 저장 { stageId: cssCode }
export const cssCodeMapAtom = atom({
  key: "cssCodeMap",
  default: {},
  effects: [localStorageEffect("csslearn_cssCodeMap", {})],
});

// 다크/라이트 테마
export const themeAtom = atom({
  key: "theme",
  default: "light",
  effects: [localStorageEffect("csslearn_theme", "light")],
});
