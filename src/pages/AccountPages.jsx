import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { categories } from "../data/categories.js";
import { movements } from "../data/movements.js";
import { challenges } from "../data/challenges.js";
import { communities } from "../data/communities.js";
import { ExpandableList } from "../components/ExpandableList.jsx";
import { ContentGrid } from "../components/ContentCards.jsx";
import { media } from "../utils/media.js";

export function AccountPage({ joining = false, account }) {
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const email = data.get("email").trim().toLowerCase();
    const password = data.get("password");
    const name = data.get("name")?.trim();
    const nickname = data.get("nickname")?.trim();
    const interests = data.getAll("interests");
    if (
      !email ||
      !password ||
      (joining && (!name || !nickname || !data.get("confirm")))
    ) {
      return setError("필수 정보를 모두 입력해 주세요.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setError("이메일 형식을 확인해 주세요.");
    if (joining && password.length < 8)
      return setError("비밀번호를 8자 이상 입력해 주세요.");
    if (joining && password !== data.get("confirm"))
      return setError("비밀번호 확인이 일치하지 않습니다.");
    if (joining && !interests.length)
      return setError("관심 운동을 하나 이상 선택해 주세요.");
    setBusy(true);
    setError("");
    try {
      const failure = joining
        ? await account.join({ name, nickname, email, password, interests })
        : await account.login(email, password);
      if (failure) return setError(failure);
      navigate(joining ? "/welcome" : location.state?.returnTo || "/", {
        replace: true,
      });
    } catch {
      setError(
        "계정 정보를 처리할 수 없습니다. HTTPS 또는 localhost에서 브라우저 저장 설정을 확인해 주세요.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="account-page reveal">
      <div>
        <h1>
          {joining ? "JOIN THE" : "WELCOME"}
          <br />
          <em>{joining ? "MOVEMENT." : "BACK."}</em>
        </h1>
        <p>
          {joining
            ? "새로운 움직임의 시작. KINETIC과 함께하세요."
            : "당신의 움직임을 이어가세요."}
        </p>
        <p className="account-note">
          테스트 계정을 사용하세요. 실제 개인정보나 기존 비밀번호는 입력하지
          마세요. 계정 정보는 이 브라우저에만 저장됩니다.
        </p>
      </div>
      <form className="account-form" noValidate onSubmit={submit}>
        {joining && (
          <>
            <label>
              이름
              <input name="name" required maxLength={60} />
            </label>
            <label>
              닉네임
              <input name="nickname" required maxLength={30} />
            </label>
          </>
        )}
        <label>
          이메일
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          비밀번호
          <input
            name="password"
            type={show ? "text" : "password"}
            autoComplete={joining ? "new-password" : "current-password"}
            required
          />
        </label>
        {joining && (
          <label>
            비밀번호 확인
            <input
              name="confirm"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              required
            />
          </label>
        )}
        <button
          className="text-link account-toggle"
          type="button"
          aria-pressed={show}
          onClick={() => setShow(!show)}
        >
          {show ? "비밀번호 숨기기" : "비밀번호 표시"}
        </button>
        {joining && (
          <fieldset>
            <legend>관심 운동 카테고리</legend>
            {categories.map(({ id, title }) => (
              <label key={id}>
                <input type="checkbox" name="interests" value={id} />
                {title}
              </label>
            ))}
          </fieldset>
        )}
        {error && <p role="alert">{error}</p>}
        <button className="cta" disabled={busy}>
          {joining ? "JOIN US" : "LOGIN"}
        </button>
        <Link
          className="text-link"
          state={location.state}
          to={joining ? "/login" : "/signup"}
        >
          {joining ? "로그인" : "회원가입"}
        </Link>
      </form>
    </section>
  );
}

export function WelcomePage({ member, activityApi }) {
  const groups = [
    ["운동 프로그램", movements, "movement", activityApi.toggleMovement],
    ["챌린지", challenges, "challenge", activityApi.startChallenge],
    ["커뮤니티 모임", communities, "community", activityApi.toggleCommunity],
  ];
  return (
    <>
      <section className="welcome-hero reveal">
        <div>
          <h1>
            WELCOME TO
            <br />
            <em>KINETIC.</em>
          </h1>
          <p>{member.nickname}님, 새로운 움직임을 시작할 준비가 되었습니다.</p>
          <p>
            당신만의 속도로 움직이고, 새로운 한계에 도전하며, 함께 성장하세요.
          </p>
          <div className="detail-actions">
            <Link className="cta" to="/challenge">
              START YOUR CHALLENGE
              <br />첫 번째 도전 시작하기
            </Link>
            <Link className="text-link" to="/">
              EXPLORE KINETIC
              <br />
              KINETIC 둘러보기
            </Link>
          </div>
        </div>
        <img src={media("running.webp")} alt="" />
      </section>
      <section className="section reveal">
        <h2>
          YOUR NEXT <em>MOVE.</em>
        </h2>
        {groups.map(([label, items, type, action]) => (
          <section className="recommendations" key={type}>
            <h3>{label}</h3>
            <ExpandableList
              items={items.filter(({ category }) =>
                member.interests?.includes(category),
              )}
            >
              {(visible) => (
                <ContentGrid
                  items={visible}
                  type={type}
                  activity={activityApi.activity}
                  action={action}
                  onCancel={activityApi.requestCancel}
                  onRestart={activityApi.requestRestart}
                />
              )}
            </ExpandableList>
          </section>
        ))}
      </section>
    </>
  );
}
