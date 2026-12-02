import React, { useEffect, useLayoutEffect, useRef } from "react";
import { Link, useLocation, useNavigate, useNavigationType } from "react-router-dom";

const positions = new Map();
const titles = {
  about: "ABOUT", movement: "MOVEMENT", challenge: "CHALLENGE", community: "COMMUNITY",
  journal: "JOURNAL", goods: "GOODS", "my-activity": "MY ACTIVITY", login: "LOGIN", signup: "JOIN US", welcome: "WELCOME",
};

export function PageNavigation() {
  const { key, pathname, search } = useLocation();
  const navigation = useNavigationType();
  const lastPath = useRef(pathname);
  useLayoutEffect(() => {
    const [, section, subpage] = pathname.split("/");
    const title = section === "community" && subpage === "board" ? "COMMUNITY BOARD" : titles[section];
    document.title = title ? `${title} | KINETIC` : section ? "페이지를 찾을 수 없습니다 | KINETIC" : "KINETIC — MOVE BEYOND LIMITS";
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const restored = navigation === "POP" && positions.has(key);
    const target = restored ? positions.get(key) : 0;
    const keepPosition = navigation === "REPLACE" && lastPath.current === pathname;
    lastPath.current = pathname;
    if (!keepPosition) window.scrollTo({ top: target, behavior: "instant" });
    const save = () => positions.set(key, window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    save();
    return () => {
      window.removeEventListener("scroll", save);
      history.scrollRestoration = previous;
    };
  }, [key, pathname, search, navigation]);
  return null;
}

export function DetailLink({ to, ...props }) {
  const location = useLocation();
  const fromList = location.state?.fromList || location.pathname + location.search;
  const listDistance = (location.state?.listDistance || 0) + 1;
  return <Link to={to} state={{ fromList, listDistance }} {...props} />;
}

export function BackToList({ fallback }) {
  const location = useLocation();
  const navigate = useNavigate();
  return <Link className="text-link" to={location.state?.fromList || fallback} onClick={(event) => {
    if (!location.state?.fromList || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(-(location.state.listDistance || 1));
  }}>목록으로 돌아가기</Link>;
}

export function useContentTitle(title) {
  useEffect(() => {
    if (title) document.title = `${title} | KINETIC`;
  }, [title]);
}
