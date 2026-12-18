import React from "react";
import {
  BackToList,
  DetailLink,
  useContentTitle,
} from "../components/PageNavigation.jsx";
import { categories } from "../data/categories.js";
import { useParams } from "react-router-dom";
import { movements } from "../data/movements.js";
import { challenges } from "../data/challenges.js";
import { communities } from "../data/communities.js";
import { journals } from "../data/journals.js";
import { media, publicAsset } from "../utils/media.js";
import { NotFoundPage } from "./NotFoundPage.jsx";
const collections = {
  movement: movements,
  challenge: challenges,
  community: communities,
  journal: journals,
};
const listByType = {
  movement: "/movement",
  challenge: "/challenge",
  community: "/community/crew",
  journal: "/journal",
};
export function DetailPage({ activityApi, contentType }) {
  const params = useParams();
  const { id } = params;
  const type = contentType || params.type;
  const item = Object.hasOwn(collections, type)
    ? collections[type].find((entry) => entry.id === id)
    : undefined;
  useContentTitle(item?.title);
  if (!item) return <NotFoundPage />;
  const {
    activity,
    startChallenge,
    toggleMission,
    toggleCommunity,
    toggleMovement,
    toggleJournal,
  } = activityApi;
  const entry = activity.challenges[id];
  const saved =
    type === "movement"
      ? activity.savedMovementIds.includes(id)
      : type === "journal"
        ? activity.savedJournalIds.includes(id)
        : type === "community"
          ? activity.communityIds.includes(id)
          : Boolean(entry);
  const isComplete =
    type === "challenge" && activity.completedChallenges.includes(id);
  const action = () =>
    type === "movement"
      ? toggleMovement(id)
      : type === "journal"
        ? toggleJournal(id)
        : type === "community"
          ? toggleCommunity(id)
          : entry
            ? activityApi.requestCancel(id)
            : startChallenge(id);
  const label =
    type === "challenge"
      ? saved
        ? "참여 취소"
        : "참여하기"
      : type === "community"
        ? saved
          ? "신청 취소"
          : "모임 신청"
        : saved
          ? "저장 취소"
          : "저장하기";
  const completed = entry?.completedMissionIds.length || 0;
  const related =
    type === "movement" || type === "journal"
      ? collections[type]
          .filter((other) => other.id !== id)
          .sort(
            (a, b) =>
              Number(b.category === item.category) -
              Number(a.category === item.category),
          )
          .slice(0, 3)
      : [];
  return (
    <article className="detail-page reveal">
      <div className={`detail-visual${type === "community" ? " crew-detail-visual" : type === "challenge" ? " challenge-detail-visual" : type === "movement" ? " movement-detail-visual" : ""}`}>
        <img src={item.imagePath ? publicAsset(item.imagePath) : media(item.image)}
          style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
          alt={type === "movement" ? `${item.title} 운동 장면` : ""} />
      </div>
      <div className="detail-content">
        <p className="eyebrow">
          <span />
          {item.eyebrow || item.type || "KINETIC COMMUNITY"}
        </p>
        <h1>{item.title}</h1>
        {type === "journal" && (
          <p className="detail-meta">
            {categories.find(({ id }) => id === item.category)?.label} ·{" "}
            <time dateTime={item.publishedAt}>{item.publishedAt}</time>
          </p>
        )}
        <p className="detail-summary">{item.summary}</p>
        {item.goal && <p className="detail-meta">목표 · {item.goal}</p>}
        {item.level && (
          <p className="detail-meta">
            {item.level}
            {item.duration && ` · 권장 ${item.duration}`}
          </p>
        )}
        {item.date && (
          <p className="detail-meta">
            {item.example && "예시 일정 · "}
            {item.date}
            <br />
            {item.place}
          </p>
        )}
        {item.steps && (
          <ol className="detail-list">
            {item.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        {item.caution && (
          <p className="account-note">
            <strong>주의사항</strong> · {item.caution}
          </p>
        )}
        {item.body?.map((paragraph) => (
          <p className="article-copy" key={paragraph}>
            {paragraph}
          </p>
        ))}
        {item.missions && (
          <div className="missions">
            <div className="progress-label">
              <strong>진행률</strong>
              <span>
                {completed} / {item.missions.length} ·{" "}
                {Math.round((completed / item.missions.length) * 100)}%
              </span>
            </div>
            <progress value={completed} max={item.missions.length} />
            {item.missions.map((mission) => (
              <label key={mission.id}>
                <input
                  type="checkbox"
                  disabled={!entry || isComplete}
                  checked={
                    entry?.completedMissionIds.includes(mission.id) || false
                  }
                  onChange={() =>
                    toggleMission(id, mission.id, item.missions.length, entry?.attemptId)
                  }
                />
                {mission.title}
              </label>
            ))}
          </div>
        )}
        <div className="detail-actions">
          {isComplete ? (
            <p className="challenge-status">
              CHALLENGE COMPLETE · 모든 미션을 완수했습니다!
            </p>
          ) : (
            <button className="cta" type="button" onClick={action}>
              {label}
            </button>
          )}
          <BackToList fallback={listByType[type]} />
        </div>
        {related.length > 0 && (
          <section className="detail-related">
            <h3>{type === "journal" ? "관련 저널" : "관련 가이드"}</h3>
            <ul>
              {related.map((other) => (
                <li key={other.id}>
                  <DetailLink className="text-link" to={`/${type}/${other.id}`}>
                    {other.title}
                  </DetailLink>
                </li>
              ))}
            </ul>
            {type === "journal" && (
              <img src={media(related[0].image)} alt="" loading="lazy" />
            )}
          </section>
        )}
        {type === "community" && <p className="account-note"></p>}
      </div>
    </article>
  );
}
