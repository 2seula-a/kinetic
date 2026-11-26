import React from "react";
import { DetailLink } from "./PageNavigation.jsx";
import { media } from "../utils/media.js";

function ChallengeCard({ item, entry, completed, action, onCancel }) {
  const href = `/challenge/${item.id}`;
  const count = entry?.completedMissionIds.length ?? 0;
  const total = item.missions.length;
  const duration = item.duration.replace(/^(\d+)일$/, "$1 DAY CHALLENGE");

  return <article className="content-card challenge-card">
    <div className="challenge-card-visual">
      <DetailLink className="card-image" aria-label={`${item.title} 상세 보기`} to={href}>
        <img src={media(item.image)} alt="" loading="lazy" />
      </DetailLink>
      {entry && <span className="challenge-status">{completed ? "CHALLENGE COMPLETE" : "참여 중"}</span>}
    </div>
    <div className="card-info">
      <p>{duration}</p>
      <h3><DetailLink to={href}>{item.title}</DetailLink></h3>
      <p>{item.summary}</p>
      <p>{item.goal} · {item.duration} · {item.level}</p>
      {entry && <p>{count} / {total} 미션 완료 · {Math.round(count / total * 100)}%</p>}
      {completed && <p>모든 미션을 완수했습니다!</p>}
    </div>
    <div className="challenge-card-actions">
      <DetailLink className="card-action" to={href}>자세히 보기</DetailLink>
      {completed ? <p className="card-action challenge-card-complete">완료</p> : (
        <button className="card-action" type="button" onClick={() => entry ? onCancel(item.id) : action(item.id)}>
          {entry ? "참여 취소" : "참여하기"}<span aria-hidden="true">{entry ? "✓" : "+"}</span>
        </button>
      )}
    </div>
  </article>;
}

export function ContentGrid({ items, type, activity, action, onCancel }) {
  if (!items.length) return <p className="empty-state">이 활동 유형에 해당하는 콘텐츠가 없습니다.</p>;
  return <div className={`content-grid content-grid--${type}`}>{items.map((item) => {
    if (type === "challenge") return <ChallengeCard key={item.id} item={item}
      entry={activity.challenges[item.id]} completed={activity.completedChallenges.includes(item.id)}
      action={action} onCancel={onCancel} />;
    const saved = type === "movement" ? activity.savedMovementIds.includes(item.id) : type === "journal" ? activity.savedJournalIds.includes(item.id) : activity.communityIds.includes(item.id);
    return <article className="content-card" key={item.id}>
      <DetailLink className="card-image" aria-label={`${item.title} 상세 보기`} to={`/${type === "community" ? "community/crew" : type}/${item.id}`}><img src={media(item.image)} alt="" loading="lazy" /></DetailLink>
      <div className="card-info"><div><p>{item.eyebrow || item.type || item.date}</p><h3><DetailLink to={`/${type === "community" ? "community/crew" : type}/${item.id}`}>{item.title}</DetailLink></h3><p>{item.summary}</p>{type === "community" && <p>{item.example && "예시 일정 · "}{item.date} · {item.place}{item.level && ` · ${item.level}`}</p>}</div></div>
      <button className="card-action" type="button" onClick={() => action(item.id)}>
        {type === "community" ? (saved ? "신청 완료 · 취소" : "모임 신청") : (saved ? "저장 취소" : "저장하기")}<span aria-hidden="true">{saved ? "✓" : "+"}</span>
      </button>
    </article>;
  })}</div>;
}
