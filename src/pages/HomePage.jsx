import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Campaign } from "../components/Campaign.jsx";
import { CrewScheduleList } from "../components/CrewScheduleList.jsx";
import { BoardPreview } from "./CommunityPage.jsx";
import { ExpandableList } from "../components/ExpandableList.jsx";
import { ContentGrid } from "../components/ContentCards.jsx";
import { Hero, Ticker } from "../components/HeroTicker.jsx";
import { categories } from "../data/categories.js";
import { movements } from "../data/movements.js";
import { challenges } from "../data/challenges.js";
import { communities } from "../data/communities.js";
import { journals, journalStories } from "../data/journals.js";
import { publicAsset } from "../utils/media.js";

import "../styles/home.css";

const categoryImages = {
  running: "MOVEMENT_RUNNING_FIXED.webp",
  training: "MOVEMENT_TRAINNING_FIXED.webp",
  lifestyle: "MOVEMENT_LIFESTYLE_FIXED.webp",
};

const homeJournals = journals.map((story) => ({
  ...story,
  imagePath: journalStories.find(({ id }) => id === story.id)?.cover?.path,
}));

function ViewAll({ to, children }) {
  return <Link className="text-link service-view-all" to={to}>{children} <span aria-hidden="true">→</span></Link>;
}

export function HomePage({ activityApi, posts }) {
  const { activity, startChallenge, toggleCommunity, toggleMovement, toggleJournal } = activityApi;
  const [params, setParams] = useSearchParams();
  const difficulty = params.get("level") || "전체";
  const requestedCategory = params.get("category");
  const filter = categories.some(({ id }) => id === requestedCategory) ? requestedCategory : "all";
  const setFilter = (category) => {
    const next = new URLSearchParams(params);
    if (category === "all") next.delete("category"); else next.set("category", category);
    setParams(next, { replace: true });
  };
  const section = params.get("section");
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (section) document.getElementById(section)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [section]);
  const byCategory = (items) => items.filter(({ category }) => filter === "all" || filter === category);
  const visibleChallenges = byCategory(challenges).filter(({ level }) => difficulty === "전체" || level === difficulty);
  return <><Hero /><Ticker />
    <section className="section reveal" id="categories"><h2>FIND YOUR <em>MOVEMENT.</em></h2><div className="movement-category-grid home-category-grid">
      {categories.map((category) => <Link className="home-category-link" key={category.id} to={`/movement?category=${category.id}`}>
        <img src={publicAsset(`images/MOVEMENT/${categoryImages[category.id]}`)} alt={category.title} loading="lazy" />
        <div className="movement-category-card">
          <span className="movement-category-arrow" aria-hidden="true">{"\u2197"}</span>
          <span className="movement-category-label">{category.label}</span>
          <strong>{category.title}</strong>
          <span>{category.copy}</span>
        </div>
      </Link>)}
    </div>
    <div className="movement-guides" id="programs"><div className="section-heading"><h2>MOVE <em>GUIDES.</em></h2><div className="filters" aria-label="운동 카테고리 필터">{[{ id: "all", label: "전체" }, ...categories].map((category) => <button type="button" key={category.id} aria-pressed={filter === category.id} onClick={() => setFilter(category.id)}>{category.label}</button>)}</div></div><ExpandableList key={filter} items={byCategory(movements)}>{(items) => <ContentGrid items={items} type="movement" activity={activity} action={toggleMovement} useGuideArtwork />}</ExpandableList><ViewAll to="/movement">VIEW ALL GUIDES</ViewAll></div></section>
    <section className="section reveal" id="challenges"><div className="section-heading"><h2>FIND YOUR <em>CHALLENGE.</em></h2><div className="filters" aria-label="챌린지 난이도 필터">
      {["전체", "초급", "중급", "고급"].map((level) => (
        <button key={level} type="button" aria-pressed={difficulty === level} onClick={() => setParams((previous) => { const next = new URLSearchParams(previous); next.delete("section"); next.set("level", level); return next; }, { replace: true })}>{level}</button>
      ))}
    </div></div><ExpandableList key={`${filter}:${difficulty}`} items={visibleChallenges}>{(items) => (items.length ? <ContentGrid items={items} type="challenge" activity={activity} action={startChallenge} onCancel={activityApi.requestCancel} onRestart={activityApi.requestRestart} /> : <p className="empty-state">해당 조건의 챌린지가 없습니다.</p>)}</ExpandableList><ViewAll to="/challenge">VIEW ALL CHALLENGES</ViewAll></section>
    <Campaign video="KINETIC_CAMPAIGN.mp4" poster="KINETIC_CAMPAIGN_SCENE02_FOCUS.webp" widescreen />
    <section className="section reveal" id="community">
      <CrewScheduleList items={byCategory(communities)} scope={filter} activity={activity} action={toggleCommunity} />
      <ViewAll to="/community">EXPLORE COMMUNITY</ViewAll>
      <BoardPreview posts={posts} />
    </section>
    <section className="section reveal" id="journal"><div className="section-heading"><h2>KINETIC <em>JOURNAL.</em></h2></div><ExpandableList key={filter} items={byCategory(homeJournals)}>{(items) => <ContentGrid items={items} type="journal" activity={activity} action={toggleJournal} />}</ExpandableList><ViewAll to="/journal">VIEW ALL JOURNAL</ViewAll></section>
    <section className="story reveal" id="story"><h2>ALWAYS<br /><em>IN MOTION.</em></h2><div><p className="eyebrow">OUR STORY</p><p>KINETIC은 기록과 경쟁을 넘어 각자의 한계에 도전하는 사람들을 위한 스포츠 플랫폼입니다. 움직임을 일상으로 만들고, 함께 운동하는 사람들과 연결되며, 작은 도전을 통해 꾸준히 성장합니다.</p><ul className="brand-values"><li>MOVEMENT · 움직임</li><li>CHALLENGE · 도전</li><li>GROWTH · 성장</li><li>CONNECTION · 연결</li></ul><button className="cta" type="button" onClick={() => document.getElementById("categories")?.scrollIntoView()}>종목별 프로그램</button><div><ViewAll to="/about">ABOUT KINETIC</ViewAll></div></div></section>
  </>;
}
