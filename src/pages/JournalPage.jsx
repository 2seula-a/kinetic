import React from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { DetailLink, useContentTitle } from "../components/PageNavigation.jsx";
import { journalCategories, journalStories } from "../data/journals.js";
import { media, publicAsset } from "../utils/media.js";
import { NotFoundPage } from "./NotFoundPage.jsx";
import "../styles/journal.css";

const pageSize = 6;
const featured = journalStories.find((story) => story.featured);
const latest = [...journalStories].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

function JournalImage({ file, src = file ? media(file) : null, className = "", eager = false, alt = "" }) {
  return <div className={`journal-image ${className}`}>
    {src && <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} />}
  </div>;
}

export function StoryCover({ story, ...imageProps }) {
  return story.cover
    ? <JournalImage {...imageProps} src={publicAsset(story.cover.path)} alt={story.cover.alt} />
    : <JournalImage {...imageProps} file={story.image} />;
}

const storyPath = (story) => `/journal/${story.id}`;

function StoryMeta({ story }) {
  return <p className="journal-meta">
    <time dateTime={story.publishedAt}>{story.publishedAt.replaceAll("-", ".")}</time>
    <span aria-hidden="true"> · </span>읽기 {story.readingMinutes}분
    {story.draft && <span> · 편집 초안</span>}
  </p>;
}

function Bookmark({ story, activityApi }) {
  const saved = activityApi.activity.savedJournalIds.includes(story.id);
  return <button className="journal-bookmark" type="button" aria-pressed={saved}
    aria-label={`${story.title} 북마크`} title={saved ? "저장 취소" : "저장"}
    onClick={() => activityApi.toggleJournal(story.id)}>
    <svg aria-hidden="true" width="20" height="22" viewBox="0 0 20 22" fill={saved ? "currentColor" : "none"}>
      <path d="M4 3h12v16l-6-4-6 4V3Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  </button>;
}

function StoryCard({ story, activityApi }) {
  const to = storyPath(story);
  return <article className="journal-card">
    <StoryCover story={story} />
    <p className="journal-category">{story.category.toUpperCase()}</p>
    <h3><DetailLink className="journal-card-title" to={to}>{story.title}</DetailLink></h3>
    <p className="journal-summary">{story.summary}</p>
    <StoryMeta story={story} />
    <div className="journal-card-actions">
      <DetailLink className="journal-read" to={to} aria-label={`${story.title} · READ STORY`}>READ STORY</DetailLink>
      <Bookmark story={story} activityApi={activityApi} />
    </div>
  </article>;
}

export function JournalPage({ activityApi }) {
  const [params, setParams] = useSearchParams();
  const requestedCategory = params.get("category");
  const category = journalCategories.includes(requestedCategory) ? requestedCategory : "all";
  const requestedCount = Number(params.get("count"));
  const count = Number.isSafeInteger(requestedCount) && requestedCount >= pageSize ? requestedCount : pageSize;
  const stories = latest.filter((story) => category === "all" || story.category === category);

  function selectCategory(nextCategory) {
    if (nextCategory === category) return;
    setParams(nextCategory === "all" ? {} : { category: nextCategory }, { replace: true });
  }

  return <div className="journal-page">
    <section className="journal-section journal-hero reveal" aria-labelledby="journal-heading">
      <JournalImage className="journal-image--wide"
        src={publicAsset("images/JOURNAL/KINETIC_JOURNAL_RUNNING_CREW.webp")}
        alt="노을이 비치는 강변을 함께 달리는 러닝 크루" eager />
      <div className="journal-hero-copy">
        <p className="eyebrow">KINETIC JOURNAL</p>
        <h1 id="journal-heading">BEYOND <em>THE MOVE.</em></h1>
        <p>움직임에 대한 새로운 시선.</p>
      </div>
    </section>
    <section className="journal-section reveal" aria-labelledby="journal-featured">
      <h2 id="journal-featured">FEATURED <em>STORY.</em></h2>
      <div className="journal-featured">
        <DetailLink to={storyPath(featured)} aria-label={featured.title}>
          <StoryCover story={featured} />
        </DetailLink>
        <div className="journal-featured-copy">
          <p className="journal-category">{featured.category.toUpperCase()} · EDITOR’S PICK</p>
          <h3>{featured.title}</h3>
          <p className="journal-summary">{featured.summary}</p>
          <StoryMeta story={featured} />
          <DetailLink className="cta" to={storyPath(featured)}>READ STORY</DetailLink>
        </div>
      </div>
    </section>
    <section className="journal-section reveal" aria-labelledby="journal-latest">
      <div className="journal-latest-heading">
        <h2 id="journal-latest">LATEST <em>STORIES.</em></h2>
        <div className="filters journal-filters" role="group" aria-label="저널 카테고리">
          {["all", ...journalCategories].map((id) => (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => selectCategory(id)}>{id.toUpperCase()}</button>
          ))}
        </div>
      </div>
      <div className="journal-grid" id="journal-results">
        {stories.slice(0, count).map((story) => <StoryCard key={story.id} story={story} activityApi={activityApi} />)}
      </div>
      {count < stories.length && <div className="journal-load-more">
        <button className="plain-button" type="button" aria-controls="journal-results"
          onClick={() => setParams((previous) => {
            const next = new URLSearchParams(previous);
            next.set("count", count + pageSize);
            return next;
          }, { replace: true })}>LOAD MORE +</button>
      </div>}
    </section>
    <section className="journal-section journal-cta reveal">
      <p className="eyebrow">JOIN THE MOVEMENT</p>
      <h2>STORIES THAT <em>MOVE US.</em></h2>
      <p>움직임을 통해 발견하는 더 넓은 세상.<br />KINETIC과 함께 새로운 움직임을 시작하세요.</p>
      <div className="service-links">
        <Link className="cta" to="/community">JOIN COMMUNITY</Link>
        <Link className="cta" to="/challenge">EXPLORE CHALLENGE</Link>
      </div>
    </section>
  </div>;
}

export function JournalDetailPage({ activityApi }) {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const story = journalStories.find((item) => item.id === id);
  useContentTitle(story?.title);
  if (!story) return <NotFoundPage />;

  const related = latest.filter((item) => item.id !== id)
    .sort((a, b) => Number(b.category === story.category) - Number(a.category === story.category)).slice(0, 3);
  const origin = location.state?.fromList;
  const journalOrigin = origin === "/journal" || origin?.startsWith("/journal?");
  const to = journalOrigin ? origin : "/journal";
  const back = (event) => {
    if (!journalOrigin || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(-(location.state.listDistance || 1));
  };

  return <div className="journal-page journal-detail">
    <article className="journal-section">
      <header className="journal-article-heading">
        <Link className="text-link" to={to} onClick={back}>BACK TO JOURNAL</Link>
        <p className="journal-category">{story.category.toUpperCase()}</p>
        <h1>{story.title}</h1>
        <p className="journal-summary">{story.summary}</p>
        <div className="journal-article-meta"><StoryMeta story={story} /><Bookmark story={story} activityApi={activityApi} /></div>
      </header>
      <StoryCover story={story} className="journal-image--wide journal-article-image" eager />
      <div className="journal-copy">
        {story.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        <blockquote>{story.highlight ?? story.summary}</blockquote>
      </div>
    </article>
    <section className="journal-section reveal" aria-labelledby="journal-related">
      <h2 id="journal-related">RELATED <em>STORIES.</em></h2>
      <div className="journal-grid">
        {related.map((item) => <StoryCard key={item.id} story={item} activityApi={activityApi} />)}
      </div>
      <Link className="cta" to={to} onClick={back}>목록으로 돌아가기</Link>
    </section>
  </div>;
}
