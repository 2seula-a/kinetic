import React, { useEffect, useRef, useState } from "react";
import { HashRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { PageNavigation } from "./components/PageNavigation.jsx";
import { AboutPage, CatalogPage } from "./pages/ServicePages.jsx";
import { JournalDetailPage, JournalPage } from "./pages/JournalPage.jsx";
import { GoodsPage } from "./pages/GoodsPage.jsx";
import { Layout } from "./components/Layout.jsx";
import { useActivity } from "./hooks/useActivity.js";
import { useReveal } from "./hooks/useReveal.js";
import { HomePage } from "./pages/HomePage.jsx";
import { DetailPage } from "./pages/DetailPage.jsx";
import { MyActivityPage } from "./pages/MyActivityPage.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";
import { useAccount } from "./hooks/useAccount.js";
import { AccountPage, WelcomePage } from "./pages/AccountPages.jsx";
import { useBoard } from "./hooks/useBoard.js";
import { BoardPostPage, CommunityPage } from "./pages/CommunityPage.jsx";
import "./styles/account.css";

function AppRoutes() {
  const account = useAccount();
  return <MemberRoutes key={account.member?.id ?? "guest"} account={account} />;
}

function MemberRoutes({ account }) {
  const location = useLocation();
  const member = account.member;
  const activity = useActivity(member?.id);
  const board = useBoard(member);
  const [prompt, setPrompt] = useState(null);
  const dialog = useRef(null);
  const returnTo = location.pathname + location.search;
  useReveal();

  useEffect(() => {
    if (prompt && !dialog.current.open) dialog.current.showModal();
  }, [prompt]);

  const requestLogin = () => setPrompt({ login: true });
  const requireMember = (action) => (...args) => {
    if (!member) { requestLogin(); return; }
    action(...args);
  };
  const activityApi = {
    activity: activity.activity,
    startChallenge: requireMember(activity.startChallenge),
    toggleMission: requireMember(activity.toggleMission),
    toggleCommunity: requireMember((id) => setPrompt({ crewId: id, cancelling: activity.activity.communityIds.includes(id) })),
    toggleMovement: requireMember(activity.toggleMovement),
    toggleJournal: requireMember(activity.toggleJournal),
    requestCancel: requireMember((id) => setPrompt({ id })),
    requestRestart: requireMember((id) => setPrompt({ restartId: id })),
  };
  const close = () => {
    dialog.current.close();
    setPrompt(null);
  };

  const communityProps = { board, member, requestLogin, activityApi };
  return <>
    <PageNavigation />
    <Layout account={account}>
    {board.error && <p className="storage-notice" role="alert">{board.error}</p>}
    {activity.storageError && <p className="storage-notice" role="alert">브라우저에 활동을 저장할 수 없습니다. 새로고침하면 최근 변경이 사라질 수 있습니다.</p>}
    <Routes>
      <Route path="/" element={<HomePage activityApi={activityApi} posts={board.posts} />} />
      <Route path="/login" element={member ? <Navigate to={location.state?.returnTo || "/"} replace /> : <AccountPage key="login" account={account} />} />
      <Route path="/join" element={<Navigate to="/signup" state={location.state} replace />} />
      <Route path="/signup" element={member ? <Navigate to="/" replace /> : <AccountPage key="join" account={account} joining />} />
      <Route path="/welcome" element={member ? <WelcomePage member={member} activityApi={activityApi} /> : <Navigate to="/login" replace />} />
      <Route path="/my-activity" element={member ? <MyActivityPage activityApi={activityApi} /> : <Navigate to="/login" state={{ returnTo }} replace />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/goods" element={<GoodsPage member={member} activity={activityApi.activity} />} />
      <Route path="/journal" element={<JournalPage activityApi={activityApi} />} />
      <Route path="/journal/:id" element={<JournalDetailPage activityApi={activityApi} />} />
      {["movement", "challenge"].map((type) => (
        <Route key={type} path={`/${type}`} element={<CatalogPage key={type} type={type} activityApi={activityApi} />} />
      ))}
      <Route path="/community" element={<CommunityPage {...communityProps} />} />
      <Route path="/community/crew" element={<CommunityPage {...communityProps} />} />
      <Route path="/community/crew/:id" element={<DetailPage contentType="community" activityApi={activityApi} />} />
      <Route path="/community/board" element={<CommunityPage {...communityProps} showBoard />} />
      <Route path="/community/board/:id" element={<BoardPostPage {...communityProps} />} />
      <Route path="/:type/:id" element={<DetailPage activityApi={activityApi} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    <dialog ref={dialog} className="activity-dialog" aria-labelledby="activity-dialog-title"
      onClose={(event) => { if (!event.currentTarget.open) setPrompt(null); }}>
      {prompt?.login ? <>
        <h2 id="activity-dialog-title">KINETIC과 함께 움직여 보세요.</h2>
        <p>로그인 후 활동에 참여할 수 있습니다.</p>
        <div className="detail-actions">
          <Link className="cta" to="/login" state={{ returnTo }} onClick={close}>로그인</Link>
          <Link className="text-link" to="/signup" state={{ returnTo }} onClick={close}>회원가입</Link>
          <button className="plain-button" type="button" onClick={close}>닫기</button>
        </div>
      </> : prompt?.restartId ? <>
        <h2 id="activity-dialog-title">챌린지에 다시 참여하시겠어요?</h2>
        <p>현재 챌린지의 미션 진행률이 초기화되며, 이전 완료 기록은 유지됩니다.</p>
        <div className="detail-actions">
          <button className="plain-button" type="button" onClick={close}>취소</button>
          <button className="cta" type="button" onClick={() => { activity.restartChallenge(prompt.restartId); close(); }}>재참여</button>
        </div>
      </> : prompt?.crewId ? <>
        <h2 id="activity-dialog-title">{prompt.cancelling ? "모임 신청을 취소하시겠습니까?" : "모임에 참가 신청하시겠습니까?"}</h2>
        <p>이 기록은 현재 브라우저에만 저장되며 실제 모임 예약으로 이어지지 않습니다.</p>
        <div className="detail-actions">
          <button className="plain-button" type="button" onClick={close}>닫기</button>
          <button className="cta" type="button" onClick={() => { activity.toggleCommunity(prompt.crewId); close(); }}>
            {prompt.cancelling ? "신청 취소" : "신청 확인"}
          </button>
        </div>
      </> : <>
        <h2 id="activity-dialog-title">챌린지 참여를 취소하시겠습니까?</h2>
        <p>참여를 취소하면 해당 챌린지의 진행 기록이 초기화됩니다.</p>
        <div className="detail-actions">
          <button className="cta" type="button" onClick={close}>계속 참여하기</button>
          <button className="plain-button" type="button" onClick={() => { activity.cancelChallenge(prompt.id); close(); }}>참여 취소</button>
        </div>
      </>}
    </dialog>
    </Layout>
  </>;
}

export default function App() { return <HashRouter><AppRoutes /></HashRouter>; }
