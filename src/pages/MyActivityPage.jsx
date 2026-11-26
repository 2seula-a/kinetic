import React from "react";
import { Link } from "react-router-dom";
import { challenges } from "../data/challenges.js"; import { communities } from "../data/communities.js"; import { movements } from "../data/movements.js"; import { journals } from "../data/journals.js";
export function MyActivityPage({ activityApi }) {
  const { activity } = activityApi; const sections = [
    { title: "진행 중인 챌린지", type: "challenge", items: challenges.filter((item) => activity.challenges[item.id] && !activity.completedChallenges.includes(item.id)), detail: (item) => `${activity.challenges[item.id].completedMissionIds.length}/${item.missions.length} 미션 완료 · ${Math.round(activity.challenges[item.id].completedMissionIds.length / item.missions.length * 100)}%` },
    { title: "완료한 챌린지", type: "challenge", items: challenges.filter((item) => activity.completedChallenges.includes(item.id)), detail: (item) => `${item.missions.length}/${item.missions.length} 미션 완료` },
    { title: "신청한 모임", type: "community", items: communities.filter((item) => activity.communityIds.includes(item.id)), detail: (item) => `${item.date} · ${item.place}` },
    { title: "저장한 운동", type: "movement", items: movements.filter((item) => activity.savedMovementIds.includes(item.id)), detail: (item) => `${item.level} · ${item.duration}` },
    { title: "저장한 저널", type: "journal", items: journals.filter((item) => activity.savedJournalIds.includes(item.id)), detail: (item) => item.eyebrow },
  ];
  return <section className="activity-page reveal"><div className="page-heading"><p className="eyebrow"><span />YOUR KINETIC</p><h1>MY <em>ACTIVITY.</em></h1><p>나의 챌린지, 모임, 저장 콘텐츠를 한곳에서 확인하세요.</p></div>{sections.map((section) => <section className="activity-section" key={section.title}><h2>{section.title}</h2>{section.items.length ? <div className="activity-list">{section.items.map((item) => <Link to={`/${section.type === "community" ? "community/crew" : section.type}/${item.id}`} key={item.id}><strong>{item.title}</strong><span>{section.detail(item)}</span></Link>)}</div> : <p className="empty-state">아직 기록이 없습니다. <Link to={`/?section=${section.type === "movement" ? "programs" : section.type === "challenge" ? "challenges" : section.type}`}>콘텐츠 둘러보기</Link></p>}</section>)}<p className="account-note">활동 기록은 현재 브라우저에만 저장됩니다.</p></section>;
}
