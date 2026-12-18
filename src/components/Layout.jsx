import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { publicAsset } from "../utils/media.js";

export function Brand({ footer = false }) {
  return (
    <Link className="logo" to="/" aria-label="KINETIC 홈">
      <img src={publicAsset("kinetic_logo.png")} alt="KINETIC" />
      {footer && <span className="sr-only">홈으로</span>}
    </Link>
  );
}

export function Layout({ children, account }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = React.useState(false);
  const returnTo = location.pathname + location.search;
  return (
    <>
      <header className="site-header" id="top">
        <Brand />
        <nav aria-label="주요 메뉴">
          {Object.entries({
            ABOUT: "about",
            MOVEMENT: "movement",
            CHALLENGE: "challenge",
            COMMUNITY: "community",
            JOURNAL: "journal",
            GOODS: "goods",
          }).map(([label, id]) => (
            <NavLink key={id} to={`/${id}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="member-nav" aria-label="계정">
          {account.member ? (
            <>
              <NavLink className="activity-link" to="/my-activity">
                MY ACTIVITY
              </NavLink>
              <span className="member-name" title={account.member.nickname}>
                {account.member.nickname}
              </span>
              <button
                className="activity-link"
                type="button"
                onClick={() => {
                  if (account.logout()) navigate("/", { replace: true });
                  else setError(true);
                }}
              >
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <Link className="activity-link" to="/login" state={{ returnTo }}>
                LOGIN
              </Link>
              <Link className="activity-link" to="/signup" state={{ returnTo }}>
                JOIN US
              </Link>
            </>
          )}
        </div>
      </header>
      <main key={location.pathname}>
        {error && (
          <p role="alert">
            로그아웃에 실패했습니다. 브라우저 저장 설정을 확인해 주세요.
          </p>
        )}
        {children}
      </main>
      <footer className="site-footer">
        <Brand footer />
        <Link className="goods-footer-link" to="/goods">
          GOODS
        </Link>
        <small>© 2026 KINETIC</small>
      </footer>
    </>
  );
}
