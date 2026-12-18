import React from "react";
import { Link } from "react-router-dom";
import { useContentTitle } from "../components/PageNavigation.jsx";
export function NotFoundPage() {
  useContentTitle("페이지를 찾을 수 없습니다");
  return (
    <section className="not-found">
      <p className="eyebrow">
        <span />
        404
      </p>
      <h1>
        MOVE
        <br />
        <em>BACK.</em>
      </h1>
      <p>요청한 페이지 또는 콘텐츠를 찾을 수 없습니다.</p>
      <Link className="cta" to="/">
        홈으로 돌아가기
      </Link>
    </section>
  );
}
