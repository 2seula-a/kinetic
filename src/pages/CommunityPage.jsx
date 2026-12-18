import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ServiceHero } from "../components/ServiceHero.jsx";
import { publicAsset } from "../utils/media.js";
import { BackToList, DetailLink, useContentTitle } from "../components/PageNavigation.jsx";
import { CrewScheduleList } from "../components/CrewScheduleList.jsx";
import { ExpandableList } from "../components/ExpandableList.jsx";
import { boardCategories } from "../data/board.js";
import { categories } from "../data/categories.js";
import { communities } from "../data/communities.js";
import { NotFoundPage } from "./NotFoundPage.jsx";
import "../styles/community.css";

const boardPath = "/community/board";
const dateFormat = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeZone: "Asia/Seoul" });
const date = (value) => Number.isFinite(Date.parse(value)) ? dateFormat.format(new Date(value)) : "";
const newest = (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt);
const imagePattern = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/;

function PostList({ posts }) {
  if (!posts.length) return <p className="empty-state">게시글이 없습니다.</p>;
  return <ul className="board-list">{posts.map((post) => (
    <li key={post.id}>
      <DetailLink to={`${boardPath}/${post.id}`}>
        <p className="board-label">{boardCategories[post.category]}{post.sample && " · 예시 게시글"}</p>
        <h3>{post.title}</h3>
        <p className="board-preview-text">{post.body}</p>
        <p className="board-meta">{post.nickname} · {date(post.createdAt)} · 좋아요 {post.likes.length} · 댓글 {post.comments.length} · 조회 {post.views}</p>
      </DetailLink>
    </li>
  ))}</ul>;
}

export function BoardPreview({ posts }) {
  return <div className="board-preview">
    <h3>최신 게시글</h3>
    <PostList posts={[...posts].sort(newest).slice(0, 3)} />
    <Link className="cta" to={boardPath}>커뮤니티 게시판 보기</Link>
  </div>;
}

function CommunityTabs() {
  const { pathname } = useLocation();
  const crewActive = pathname === "/community" || pathname.startsWith("/community/crew");
  return <nav className="community-tabs" aria-label="커뮤니티 메뉴">
    <Link className="activity-link" aria-current={crewActive ? "page" : undefined} to="/community/crew">CREW</Link>
    <NavLink className="activity-link" to={boardPath}>COMMUNITY BOARD</NavLink>
  </nav>;
}

export function CommunityPage({ board, activityApi, member, requestLogin, showBoard = false }) {
  const [params, setParams] = useSearchParams();
  const crewCategory = params.get("category") || "";
  const region = params.get("region") || "";
  const [writing, setWriting] = useState(false);
  const category = params.get("boardCategory") || "";
  const query = params.get("q") || "";
  const sort = params.get("sort") || "newest";
  function setFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  const navigate = useNavigate();
  const search = query.trim().toLowerCase();
  const posts = board.posts.filter((post) => (!category || post.category === category) &&
    (post.title.toLowerCase().includes(search) || post.body.toLowerCase().includes(search)));
  posts.sort(sort === "popular" ? (a, b) => b.likes.length - a.likes.length || newest(a, b) : newest);

  const regions = [...new Set(communities.map((item) => item.region))];
  const crew = communities.filter((item) => (!crewCategory || item.category === crewCategory) &&
    (!region || item.region === region));

  return <><ServiceHero line="STRONGER" accent="TOGETHER." copy="함께 움직이고, 서로의 도전을 응원하세요."
    imageSrc={publicAsset("images/COMMUNITY/COMMUNITY.webp")}
    imageAlt="손을 한곳에 모으고 서로를 응원하는 운동 크루"
    imageClassName="community-hero-image" />
  <section className="section community-page reveal">
    <CommunityTabs />
    {showBoard ? <>
      <div className="section-heading">
        <div><h2>MOVE. SHARE. <em>CONNECT.</em></h2>
          <p>당신의 움직임을 기록하고, 서로의 도전을 응원하세요.</p></div>
        <button className="cta" type="button" onClick={() => member ? setWriting(true) : requestLogin()}>+ 글쓰기</button>
      </div>
      {writing && <PostForm onCancel={() => setWriting(false)} onSave={(fields) => {
        const id = board.savePost(fields);
        if (id) navigate(`${boardPath}/${id}`);
      }} />}
      <div className="board-tools">
        <label>카테고리<select value={category} onChange={(event) => setFilter("boardCategory", event.target.value)}>
          <option value="">전체</option>
          {Object.entries(boardCategories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select></label>
        <label>제목 및 내용 검색<input type="search" value={query} onChange={(event) => setFilter("q", event.target.value)} /></label>
        <label>정렬<select value={sort} onChange={(event) => setFilter("sort", event.target.value)}>
          <option value="newest">최신순</option><option value="popular">인기순</option>
        </select></label>
      </div>
      <ExpandableList key={JSON.stringify([category, query, sort])} items={posts} limit={6}>
        {(visible) => <PostList posts={visible} />}
      </ExpandableList>
    </> : <>
      <CrewScheduleList items={crew} scope={`${crewCategory}:${region}`}
        activity={activityApi.activity} action={activityApi.toggleCommunity}>
      <div className="board-tools">
        <label>활동 유형<select value={crewCategory} onChange={(event) => setFilter("category", event.target.value)}>
          <option value="">전체</option>
          {categories.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select></label>
        <label>지역<select value={region} onChange={(event) => setFilter("region", event.target.value)}>
          <option value="">전체 지역</option>
          {regions.map((area) => <option key={area} value={area}>{area}</option>)}
        </select></label>
      </div>
      </CrewScheduleList>
    </>}
  </section></>;
}

function PostForm({ post, onSave, onCancel }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const title = form.get("title").trim();
    const body = form.get("body").trim();
    if (!title || !body) { setError("제목과 본문을 입력해 주세요."); return; }
    const file = form.get("attachment");
    let image = form.has("removeImage") ? "" : post?.image ?? "";
    setError("");
    setBusy(true);
    try {
      if (file.size) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 512 * 1024) {
          setError("512KB 이하의 JPG, PNG, WebP 파일을 선택해 주세요.");
          return;
        }
        const bitmap = await createImageBitmap(file);
        bitmap.close();
        image = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        if (!imagePattern.test(image)) throw new Error("Invalid image");
      }
      onSave({ title, body, category: form.get("category"), image });
    } catch {
      setError("첨부 이미지를 읽을 수 없습니다. 파일을 확인해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return <form className="board-form" onSubmit={submit}>
    <label>카테고리<select name="category" defaultValue={post?.category}>
      {Object.entries(boardCategories).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </select></label>
    <label>제목<input name="title" required maxLength={100} defaultValue={post?.title} /></label>
    <label>본문<textarea name="body" required maxLength={4000} rows={6} defaultValue={post?.body} /></label>
    <label>이미지 첨부 · 최대 512KB<input name="attachment" type="file" accept="image/jpeg,image/png,image/webp" /></label>
    {post?.image && <label className="board-checkbox"><input name="removeImage" type="checkbox" />기존 이미지 제거</label>}
    {error && <p role="alert">{error}</p>}
    <div className="detail-actions"><button className="cta" disabled={busy}>{post ? "수정 저장" : "등록"}</button>
      <button className="plain-button" type="button" disabled={busy} onClick={onCancel}>취소</button></div>
  </form>;
}

function CommentForm({ initial = "", onSubmit, onCancel }) {
  const [body, setBody] = useState(initial);
  return <form className="board-form" onSubmit={(event) => {
    event.preventDefault();
    if (body.trim() && onSubmit(body)) setBody("");
  }}>
    <label>댓글<textarea rows={3} maxLength={1000} required value={body} onChange={(event) => setBody(event.target.value)} /></label>
    <div className="detail-actions">
      <button className="cta" disabled={!body.trim()}>{onCancel ? "댓글 수정 저장" : "댓글 등록"}</button>
      {onCancel && <button className="plain-button" type="button" onClick={onCancel}>취소</button>}
    </div>
  </form>;
}

export function BoardPostPage({ board, member, requestLogin }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [commentId, setCommentId] = useState(null);
  const dialog = useRef(null);
  const viewed = useRef(null);
  const post = board.posts.find((item) => item.id === id);
  useContentTitle(post?.title);
  useEffect(() => {
    if (post && viewed.current !== id) { viewed.current = id; board.view(id); }
  }, [id, post, board]);
  if (!post) return <NotFoundPage />;
  const owner = Boolean(member && post.authorId === member.id);
  const liked = Boolean(member && post.likes.includes(member.id));
  return <section className="section community-page reveal">
    <CommunityTabs />
    <BackToList fallback={boardPath} />
    <article className="board-post">
      <p className="board-label">{boardCategories[post.category]}{post.sample && " · 예시 게시글"}</p>
      <h2>{post.title}</h2>
      <p className="board-meta">{post.nickname} · {date(post.createdAt)} · 조회 {post.views}{post.updatedAt && ` · 수정 ${date(post.updatedAt)}`}</p>
      <p className="board-body">{post.body}</p>
      {imagePattern.test(post.image) && <img className="board-attachment" src={post.image} alt="게시글 첨부 이미지" />}
      <div className="detail-actions">
        <button className="plain-button" type="button" aria-pressed={liked} onClick={() => member ? board.like(id) : requestLogin()}>좋아요 {post.likes.length}</button>
        {owner && <><button className="plain-button" type="button" onClick={() => setEditing(true)}>수정</button>
          <button className="plain-button" type="button" onClick={() => dialog.current.showModal()}>삭제</button></>}
      </div>
      {editing && <PostForm post={post} onCancel={() => setEditing(false)}
        onSave={(fields) => { if (board.savePost(fields, id)) setEditing(false); }} />}
    </article>
    <section className="board-comments" aria-label="댓글">
      <h3>댓글 {post.comments.length}</h3>
      <ul className="board-list">{post.comments.map((comment) => (
        <li key={comment.id} className="board-comment">
          <p className="board-meta">{comment.nickname} · {date(comment.createdAt)}{comment.sample && " · 예시 댓글"}</p>
          <p className="board-body">{comment.body}</p>
          {member && comment.authorId === member.id && <div className="detail-actions">
            <button className="plain-button" type="button" onClick={() => setCommentId(comment.id)}>댓글 수정</button>
            <button className="plain-button" type="button" onClick={() => board.changeComment(id, comment.id, "", true)}>댓글 삭제</button>
          </div>}
          {commentId === comment.id && <CommentForm initial={comment.body} onCancel={() => setCommentId(null)}
            onSubmit={(body) => {
              const saved = board.changeComment(id, comment.id, body);
              if (saved) setCommentId(null);
              return saved;
            }} />}
        </li>
      ))}</ul>
      {member ? <CommentForm onSubmit={(body) => board.changeComment(id, null, body)} />
        : <button className="cta" type="button" onClick={requestLogin}>댓글 작성</button>}
    </section>
    <dialog ref={dialog} className="activity-dialog" aria-labelledby="delete-post-title">
      <h2 id="delete-post-title">게시글을 삭제하시겠습니까?</h2>
      <p>{board.error || "게시글과 댓글이 함께 삭제됩니다."}</p>
      <div className="detail-actions">
        <button className="plain-button" type="button" onClick={() => dialog.current.close()}>취소</button>
        <button className="cta" type="button" onClick={() => {
          if (board.remove(id)) { dialog.current.close(); navigate(boardPath, { replace: true }); }
        }}>삭제</button>
      </div>
    </dialog>
  </section>;
}
