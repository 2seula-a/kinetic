import { useRef, useState } from "react";
import { boardCategories, samplePosts } from "../data/board.js";

const key = "kinetic-board-v1";
const isRecord = (value) => value && typeof value.id === "string" && typeof value.body === "string";

function readBoard() {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return samplePosts;
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) return samplePosts;
    return value.filter((post) => isRecord(post) && typeof post.title === "string").map((post) => ({
      ...post,
      comments: Array.isArray(post.comments) ? post.comments.filter(isRecord) : [],
      likes: Array.isArray(post.likes) ? [...new Set(post.likes.filter((id) => typeof id === "string"))] : [],
      views: Number.isSafeInteger(post.views) && post.views >= 0 ? post.views : 0,
    }));
  } catch {
    return samplePosts;
  }
}

export function useBoard(member) {
  const [posts, setPosts] = useState(readBoard);
  const current = useRef(posts);
  const [error, setError] = useState("");

  function commit(next) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      current.current = next;
      setPosts(next);
      setError("");
      return true;
    } catch {
      setError("게시판을 저장하지 못했습니다. 브라우저 저장 공간을 확인하고 다시 시도해 주세요.");
      return false;
    }
  }

  function change(id, transform) {
    const post = current.current.find((item) => item.id === id);
    if (!post) return false;
    const result = transform(post);
    if (result === post) return false;
    return commit(result ? current.current.map((item) => item.id === id ? result : item)
      : current.current.filter((item) => item.id !== id));
  }

  function record(fields) {
    return { ...fields, id: crypto.randomUUID(), authorId: member.id, nickname: member.nickname, createdAt: new Date().toISOString() };
  }

  function savePost({ category, title, body, image }, id) {
    if (!member || !Object.hasOwn(boardCategories, category) || !title.trim() || !body.trim()) return false;
    const fields = { category, title: title.trim(), body: body.trim(), image };
    if (id) return change(id, (post) => post.authorId === member.id
      ? { ...post, ...fields, updatedAt: new Date().toISOString() } : post);
    const post = record({ ...fields, likes: [], views: 0, comments: [] });
    return commit([post, ...current.current]) ? post.id : false;
  }

  function changeComment(postId, commentId, body, remove = false) {
    if (!member || (!remove && !body.trim())) return false;
    return change(postId, (post) => {
      const target = post.comments.find(({ id }) => id === commentId);
      if (commentId && target?.authorId !== member.id) return post;
      const comments = !commentId ? [...post.comments, record({ body: body.trim() })]
        : remove ? post.comments.filter(({ id }) => id !== commentId)
        : post.comments.map((comment) => comment.id === commentId
          ? { ...comment, body: body.trim(), updatedAt: new Date().toISOString() } : comment);
      return { ...post, comments };
    });
  }

  return {
    posts, error, savePost, changeComment,
    view: (id) => change(id, (post) => ({ ...post, views: post.views + 1 })),
    remove: (id) => member && change(id, (post) => post.authorId === member.id ? null : post),
    like: (id) => member && change(id, (post) => ({
      ...post, likes: post.likes.includes(member.id) ? post.likes.filter((id) => id !== member.id) : [...post.likes, member.id],
    })),
  };
}
