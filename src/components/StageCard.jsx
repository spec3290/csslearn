/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import { useRecoilValue, useSetRecoilState } from "recoil";
import {
  completedStagesAtom,
  completedStageIdsAtom,
  pageAtom,
  selectedStageIdAtom,
} from "../store/Atoms";
import { CSS_TOPICS, STAGES } from "../data/Stages";

const pageIntro = css`
  margin-bottom: 24px;
`;

const eyebrow = css`
  font-size: 12px;
  font-weight: 700;
  color: var(--green);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

const title = css`
  font-size: 28px;
  font-weight: 800;
  color: var(--text);
  margin-bottom: 8px;
`;

const subtitle = css`
  font-size: 14px;
  line-height: 1.7;
  color: var(--text2);
`;

const topicList = css`
  display: grid;
  gap: 18px;
`;

const section = css`
  background: var(--card);
  border: 0.5px solid var(--border2);
  border-radius: 10px;
  padding: 18px;
`;

const sectionTop = css`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 14px;
`;

const sectionTitle = css`
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 5px;
`;

const sectionDesc = css`
  font-size: 13px;
  line-height: 1.6;
  color: var(--text2);
`;

const progressText = css`
  flex-shrink: 0;
  font-size: 12px;
  color: var(--text3);
  font-family: var(--font-code);
  padding-top: 3px;
`;

const lessonGrid = css`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
`;

const lessonButton = (done) => css`
  min-height: 92px;
  text-align: left;
  border: 0.5px solid ${done ? "var(--green)" : "var(--border)"};
  background: ${done ? "var(--green-dim)" : "var(--bg)"};
  border-radius: 8px;
  padding: 13px;
  cursor: pointer;
  color: var(--text);
  font-family: var(--font-ui);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;

  &:hover {
    border-color: var(--green);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const lessonMeta = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--text3);
  font-family: var(--font-code);
`;

const lessonTitle = css`
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
`;

const reward = css`
  color: var(--coin-text);
  font-weight: 700;
`;

const status = (done) => css`
  font-size: 11px;
  color: ${done ? "var(--green)" : "var(--text3)"};
  font-weight: 700;
`;

export default function StageCard() {
  const completedStages = useRecoilValue(completedStagesAtom);
  const completedStageIds = useRecoilValue(completedStageIdsAtom);
  const setSelectedStageId = useSetRecoilState(selectedStageIdAtom);
  const setPage = useSetRecoilState(pageAtom);
  const legacyCompletedIds = STAGES.slice(0, completedStages).map(
    (stage) => stage.id,
  );
  const completedSet = new Set([...legacyCompletedIds, ...completedStageIds]);

  function openStage(stageId) {
    setSelectedStageId(stageId);
    setPage("problem");
  }

  return (
    <>
      <div css={pageIntro}>
        <div css={eyebrow}>Choose a topic</div>
        <h1 css={title}>학습할 CSS 분야를 선택하세요</h1>
        <p css={subtitle}>
          순서대로 이어서 풀지 않아도 됩니다. 지금 필요한 개념만 골라서 연습하고,
          완료한 문제는 섹션 안에서 바로 확인할 수 있습니다.
        </p>
      </div>

      <div css={topicList}>
        {CSS_TOPICS.map((topic) => {
          const topicStages = STAGES.filter((stage) => stage.topic === topic.id);
          const doneCount = topicStages.filter((stage) =>
            completedSet.has(stage.id),
          ).length;

          return (
            <section key={topic.id} css={section}>
              <div css={sectionTop}>
                <div>
                  <h2 css={sectionTitle}>{topic.title}</h2>
                  <p css={sectionDesc}>{topic.description}</p>
                </div>
                <div css={progressText}>
                  {doneCount} / {topicStages.length}
                </div>
              </div>

              <div css={lessonGrid}>
                {topicStages.map((stage) => {
                  const done = completedSet.has(stage.id);

                  return (
                    <button
                      key={stage.id}
                      type="button"
                      css={lessonButton(done)}
                      onClick={() => openStage(stage.id)}
                    >
                      <div>
                        <div css={lessonMeta}>
                          <span>stage {String(stage.id).padStart(2, "0")}</span>
                          <span css={reward}>+{stage.reward}</span>
                        </div>
                        <div css={lessonTitle}>{stage.title}</div>
                      </div>
                      <span css={status(done)}>
                        {done ? "Completed" : "Start"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
