import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Campaign } from "../components/Campaign.jsx";
import { ContentGrid } from "../components/ContentCards.jsx";
import { ExpandableList } from "../components/ExpandableList.jsx";
import { DetailLink } from "../components/PageNavigation.jsx";
import { ServiceHero } from "../components/ServiceHero.jsx";
import { MovementHeroSlides } from "../components/MovementHeroSlides.jsx";
import { categories } from "../data/categories.js";
import { challenges } from "../data/challenges.js";
import { journals } from "../data/journals.js";
import { movements } from "../data/movements.js";
import { media, publicAsset } from "../utils/media.js";

const categoryOptions = [{ id: "all", label: "전체" }, ...categories];
const difficulties = ["전체", "초급", "중급", "고급"].map((label) => ({
  id: label,
  label,
}));
const values = [
  ["MOVEMENT", "움직임", "일상에서 가능한 움직임부터 시작합니다."],
  ["CHALLENGE", "도전", "자신에게 의미 있는 다음 목표를 정합니다."],
  ["GROWTH", "성장", "작은 변화를 쌓고 자신만의 속도를 발견합니다."],
  ["CONNECTION", "연결", "함께 움직이고 서로의 과정을 응원합니다."],
];

function Filter({ label, options, value, onChange }) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === value}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function useCatalogFilters() {
  const [params, setParams] = useSearchParams();
  const category = categories.some(({ id }) => id === params.get("category"))
    ? params.get("category")
    : "all";
  const level = difficulties.some(({ id }) => id === params.get("level"))
    ? params.get("level")
    : "전체";
  function change(key, value) {
    const next = new URLSearchParams(params);
    if (value === "all" || value === "전체") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }
  return { category, level, change };
}

export function AboutPage() {
  return (
    <div className="service-page">
      <ServiceHero
        line="BUILT FOR"
        accent="MOVEMENT."
        copy="움직임을 통해 새로운 가능성을 발견하다."
        imageSrc={publicAsset("images/ABOUT/KINETIC_ABOUT_HERO_FINAL.webp")}
        imageAlt="KINETIC 운동복을 착용한 다섯 모델"
        imageClassName="about-editorial-image"
      />
      <section className="section service-editorial reveal">
        <img className="about-editorial-image" src={publicAsset("images/ABOUT/KINETIC_ABOUT_OUR_STORY_FIXED.webp")}
          alt="함께 손을 모으고 미소 짓는 다섯 운동 모델" loading="lazy" />
        <div>
          <h2>
            OUR <em>STORY.</em>
          </h2>
          <p>
            KINETIC은 운동이 익숙한 사람과 이제 막 시작한 사람이 각자의 속도로
            움직일 수 있는 공간에서 출발했습니다. 기록과 경쟁을 넘어, 일상에서
            계속 이어갈 수 있는 움직임을 함께 찾습니다.
          </p>
        </div>
      </section>
      <section className="section reveal">
        <h2>
          OUR <em>VALUES.</em>
        </h2>
        <dl className="service-values">
          {values.map(([name, label, copy]) => (
            <div key={name}>
              <dt>
                {name} <span>{label}</span>
              </dt>
              <dd>{copy}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Campaign video="KINETIC_CAMPAIGN.mp4" poster="KINETIC_CAMPAIGN_SCENE02_FOCUS.webp" widescreen />
      <section className="story reveal">
        <h2>
          ALWAYS
          <br />
          <em>IN MOTION.</em>
        </h2>
        <div>
          <p>
            처음 움직이는 날부터 다음 목표를 마주하는 날까지, 누구나 참여하고
            서로 응원할 수 있는 스포츠 문화를 만들어갑니다.
          </p>
          <div className="service-links">
            <Link className="cta" to="/movement">
              EXPLORE MOVEMENT
            </Link>
            <Link className="cta" to="/challenge">
              FIND A CHALLENGE
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CatalogPage({ type, activityApi }) {
  const { category, level, change } = useCatalogFilters();
  const challenge = type === "challenge";
  const journal = type === "journal";
  const source = challenge ? challenges : journal ? journals : movements;
  const featured = source[0];
  const items = source.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      (!challenge || level === "전체" || item.level === level),
  );
  const title = challenge
    ? ["BEYOND YOUR", "LIMITS."]
    : journal
      ? ["BEYOND", "THE MOVE."]
      : ["FIND YOUR", "MOVEMENT."];
  const copy = challenge
    ? "작은 도전이 새로운 한계를 만듭니다."
    : journal
      ? "움직임에 대한 새로운 시선."
      : "당신에게 맞는 움직임을 발견하세요.";
  const action = challenge
    ? activityApi.startChallenge
    : journal
      ? activityApi.toggleJournal
      : activityApi.toggleMovement;
  const grid = (entries) => (
    <ContentGrid
      items={entries}
      type={type}
      activity={activityApi.activity}
      action={action}
      onCancel={activityApi.requestCancel}
      onRestart={activityApi.requestRestart}
      useGuideArtwork={type === "movement"}
    />
  );

  return (
    <div className="service-page">
      <ServiceHero
        line={title[0]}
        accent={title[1]}
        copy={copy}
        video={challenge ? "Female_athlete_sprints_on_track.mp4" : undefined}
        visual={type === "movement" ? <MovementHeroSlides /> : undefined}
        image={
          challenge
            ? "training.webp"
            : journal
              ? "lifestyle.webp"
              : "running.webp"
        }
      />
      {challenge && (
        <section className="section service-featured reveal">
          <h2>
            FEATURED <em>CHALLENGE.</em>
          </h2>
          {grid([featured])}
        </section>
      )}
      {journal && (
        <section className="section service-editorial reveal">
          <DetailLink
            to={`/journal/${featured.id}`}
            aria-label={featured.title}
          >
            <img src={media(featured.image)} alt="" loading="lazy" />
          </DetailLink>
          <div>
            <p className="eyebrow">FEATURED STORY · {featured.eyebrow}</p>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <DetailLink className="cta" to={`/journal/${featured.id}`}>
              READ STORY
            </DetailLink>
          </div>
        </section>
      )}
      {!challenge && !journal && (
        <section className="section reveal">
          <h2>
            MOVEMENT <em>CATEGORIES.</em>
          </h2>
          <div className="movement-category-grid">
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                className="movement-category-card"
                aria-pressed={category === item.id}
                onClick={() => {
                  change("category", item.id);
                  document.getElementById("movement-guides")?.scrollIntoView({ block: "start" });
                }}
              >
                <span className="movement-category-arrow" aria-hidden="true">↗</span>
                <span className="movement-category-label">{item.label}</span>
                <strong>{item.title}</strong>
                <span>{item.copy}</span>
              </button>
            ))}
          </div>
        </section>
      )}
      <section className="section reveal" id={type === "movement" ? "movement-guides" : undefined}>
        <div className="section-heading">
          <h2>
            {challenge ? (
              <>
                ALL <em>CHALLENGES.</em>
              </>
            ) : journal ? (
              <>
                ALL <em>STORIES.</em>
              </>
            ) : (
              <>
                MOVE <em>GUIDES.</em>
              </>
            )}
          </h2>
          <div className="service-filters">
            <Filter
              label="운동 유형"
              options={categoryOptions}
              value={category}
              onChange={(id) => change("category", id)}
            />
            {challenge && (
              <Filter
                label="난이도"
                options={difficulties}
                value={level}
                onChange={(id) => change("level", id)}
              />
            )}
          </div>
        </div>
        <ExpandableList
          key={JSON.stringify([type, category, level])}
          items={items}
        >
          {grid}
        </ExpandableList>
        {!challenge && !journal && category !== "all" && (
          <div className="service-links">
            <Link className="cta" to={`/challenge?category=${category}`}>
              관련 챌린지
            </Link>
            <Link className="cta" to={`/community/crew?category=${category}`}>
              관련 크루
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
