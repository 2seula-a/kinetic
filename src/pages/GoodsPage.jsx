import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ExpandableList } from "../components/ExpandableList.jsx";
import { goods, goodsCategories, rewardTiers } from "../data/goods.js";
import { media, publicAsset } from "../utils/media.js";
import "../styles/goods.css";

const photography = {
  hero: "goods-hero.png",
};
const scenes = [
  ["RUNNING", "KINETIC_MOTION_RUNNING.webp", "모자를 쓰고 야외에서 달리는 남성"],
  ["STRENGTH", "KINETIC_MOTION_STRENGTH.webp", "네온 라임 운동복을 입고 덤벨 운동을 하는 여성"],
  ["GROUP TRAINING", "KINETIC_MOTION_GROUP.webp", "야외에서 함께 달리는 여섯 명의 크루"],
  ["EVERYDAY MOTION", "KINETIC_MOTION_EVERYDAY.webp", "더플백을 들고 도심을 걷는 여성"],
];

function ProductImage({ item, variant }) {
  return <img key={variant.file} className="goods-product-image" loading="lazy"
    src={publicAsset(`images/GOODS/${variant.file}`)} alt={`${item.label} — ${variant.label}`} />;
}

function GoodsSwatches({ item, variant, onColor }) {
  return <div className="goods-swatches" role="group" aria-label={`${item.label} 색상`}>
    {item.variants.map((option) => <button className="goods-swatch" key={option.key} type="button"
      aria-label={option.label} title={option.label} aria-pressed={option.key === variant.key}
      onClick={() => onColor(option.key)}>
      <span aria-hidden="true" style={{ background: `linear-gradient(90deg, ${option.shades[0]} 50%, ${option.shades[1]} 50%)` }} />
    </button>)}
  </div>;
}

function GoodsCard({ item, variant, onColor, onOpen }) {
  return <article className="content-card goods-card">
    <button className="goods-card-image" type="button" aria-label={`${item.label} 상세 보기`} onClick={onOpen}>
      <ProductImage item={item} variant={variant} />
    </button>
    <div className="goods-card-copy">
      <p className="goods-card-category">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="goods-reward-badge">{item.reward ? <>
        <strong>{item.reward.name}</strong>
        <span>CHALLENGE {item.reward.required} COMPLETIONS</span>
      </> : "보상 조건 미정"}</p>
      <div className="goods-color-controls">
        <p>다른 색상 보기</p>
        <GoodsSwatches item={item} variant={variant} onColor={onColor} />
      </div>
    </div>
  </article>;
}

function GoodsFitImage({ item, variant }) {
  const path = item.representativeFitPath ?? variant.fitPath;
  if (!path) return null;
  const label = item.representativeFitPath ? `${item.label} 활용샷` : `${item.label} 착용샷 — ${variant.label}`;
  return <img key={path} className="goods-product-image" loading="lazy" src={publicAsset(path)} alt={label} />;
}

function GoodsDetail({ item, variant, completed, onColor, onClose }) {
  const dialog = useRef(null);
  const [purchaseNotice, setPurchaseNotice] = useState(false);
  const required = item.reward?.required;
  const remaining = completed !== null && required ? Math.max(0, required - completed) : null;
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);

  return <dialog ref={dialog} className="goods-dialog" onClose={onClose} aria-labelledby="goods-detail-title">
    <div className="goods-dialog-heading">
      <p className="eyebrow">{item.category} / CHALLENGE REWARD</p>
      <button className="plain-button" type="button" onClick={() => dialog.current.close()} autoFocus>닫기</button>
    </div>
    <h2 id="goods-detail-title">{item.name}</h2>
    <p>{item.label} · {item.description}</p>
    <div className={item.representativeFitPath || variant.fitPath ? "goods-detail-photos" : "goods-detail-photos goods-detail-photos--single"}>
      <ProductImage item={item} variant={variant} />
      <GoodsFitImage item={item} variant={variant} />
    </div>
    <dl><div>
      <dt>컬러</dt>
      <dd aria-live="polite">{variant.label}</dd>
    </div></dl>
    <GoodsSwatches item={item} variant={variant} onColor={onColor} />
    <section className="goods-reward-section" aria-labelledby="goods-reward-title">
      <h3 id="goods-reward-title">EARN YOUR GEAR</h3>
      <p>당신의 도전이 보상이 됩니다.</p>
      <p>{required
        ? `챌린지 누적 ${required}회 성공 시 획득할 수 있는 ${item.reward.name} 리워드 굿즈입니다.`
        : "이 굿즈의 챌린지 보상 조건은 아직 정해지지 않았습니다."}</p>
    </section>
    <section className="goods-reward-section" aria-labelledby="goods-progress-title">
      <h3 id="goods-progress-title">나의 챌린지 달성 현황</h3>
      {required && <p>필요 성공 횟수 {required}회</p>}
      {completed === null ? <p><Link className="text-link" to="/login" state={{ returnTo: "/goods" }}>로그인</Link> 후 나의 달성 현황을 확인하세요.</p>
        : <><p>누적 챌린지 성공 {completed}회</p>
          {required && <>
            <progress className="goods-reward-progress" aria-label="굿즈 획득 진행률" value={Math.min(completed, required)} max={required} />
            <p className="goods-reward-status">{remaining === 0 ? "조건 달성 · 획득 가능" : `굿즈 획득까지 ${remaining}회 남았습니다.`}</p>
          </>}
        </>}
    </section>
    <div className="goods-reward-actions">
      <Link className="cta" to="/challenge">CHALLENGE 참여하기 →</Link>
      <button className="plain-button" type="button" onClick={() => setPurchaseNotice(true)}>굿즈 별도 구매하기</button>
    </div>
    {purchaseNotice && <p className="goods-purchase-notice" role="status">굿즈 별도 구매는 준비 중입니다.</p>}
  </dialog>;
}

export function GoodsPage({ member, activity }) {
  const [category, setCategory] = useState("ALL");
  const [selected, setSelected] = useState(null);
  const [selectedColors, setSelectedColors] = useState({});
  const collection = useRef(null);
  const items = goods.filter((item) => category === "ALL" || item.category === category);
  const completed = member && activity ? activity.completionHistory.length : null;
  const chooseColor = (id, key) => setSelectedColors((previous) => ({ ...previous, [id]: key }));
  const currentVariant = (item) => item.variants.find(({ key }) => key === selectedColors[item.id]) ?? item.variants[0];

  return <div className="goods-page">
    <section className="goods-hero reveal">
      <img src={media(photography.hero)} alt="KINETIC 컬렉션을 착용하고 함께 달리는 두 러너" />
      <div className="goods-hero-copy">
        <p className="eyebrow">KINETIC OFFICIAL GOODS</p>
        <h1>EARN IT.<br /><em>WEAR IT.</em></h1>
        <p>도전으로 얻고, 성취를 입다.</p>
        <p>KINETIC과 함께한 도전의 순간을 특별한 굿즈로 남겨보세요. 챌린지를 달성하고 당신의 성취를 증명하는 리워드를 획득하세요.</p>
        <button className="cta" type="button" onClick={() => {
          collection.current.focus({ preventScroll: true });
          collection.current.scrollIntoView({ block: "start" });
        }}>EXPLORE COLLECTION</button>
      </div>
    </section>
    <section ref={collection} tabIndex={-1} aria-labelledby="goods-collection-title" className="section goods-collection reveal">
      <div className="section-heading">
        <h2 id="goods-collection-title">OFFICIAL <em>COLLECTION.</em></h2>
        <div className="filters" role="group" aria-label="굿즈 카테고리">
          {goodsCategories.map((name) => <button key={name} type="button" aria-pressed={category === name}
            onClick={() => setCategory(name)}>{name}</button>)}
        </div>
      </div>
      <dl className="goods-reward-tiers" aria-label="챌린지 보상 등급">
        {rewardTiers.map(({ name, required, gear }) => <div key={name}>
          <dt>{name}</dt><dd>{required}회 · {gear}</dd>
        </div>)}
      </dl>
      <p className="goods-note">굿즈별 달성 조건과 컬러를 확인하세요.</p>
      <ExpandableList key={category} items={items}>{(visible) => <div className="content-grid goods-grid">
        {visible.map((item) => <GoodsCard key={item.id} item={item} variant={currentVariant(item)}
          onColor={(key) => chooseColor(item.id, key)}
          onOpen={() => setSelected(item)} />)}
      </div>}</ExpandableList>
    </section>
    <section className="section goods-design reveal">
      <video className="goods-design-video" src={media("kinetic-stretch.mp4")}
        autoPlay loop muted playsInline aria-label="KINETIC 굿즈 원단 디테일 영상" />
      <div><h2>MADE FOR <em>MOVEMENT.</em></h2>
        <dl>{[["PERFORMANCE", "움직임을 고려한 디자인"], ["COMFORT", "편안한 착용감"], ["IDENTITY", "KINETIC만의 브랜드 정체성"]].map(([title, copy]) => (
          <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>
        ))}</dl>
      </div>
    </section>
    <section className="section goods-editorial reveal">
      <h2>KINETIC <em>IN MOTION.</em></h2>
      <div className="goods-scenes">{scenes.map(([title, file, alt]) => <figure key={title}>
        <img className="goods-photo goods-photo--motion" src={media(file)} alt={alt} loading="lazy" />
        <figcaption>{title}</figcaption>
      </figure>)}</div>
    </section>
    <section className="section goods-join reveal">
      <p className="eyebrow">JOIN THE MOVEMENT</p>
      <h2>MORE THAN <em>SPORTSWEAR.</em></h2>
      <p>같은 목표, 서로 다른 움직임. KINETIC과 함께 새로운 도전을 시작하세요.</p>
      <div className="service-links">
        <Link className="cta" to="/community">JOIN COMMUNITY</Link>
        <Link className="cta" to="/challenge">EXPLORE CHALLENGE</Link>
      </div>
    </section>
    {selected && <GoodsDetail item={selected} variant={currentVariant(selected)} completed={completed}
      onColor={(key) => chooseColor(selected.id, key)} onClose={() => setSelected(null)} />}
  </div>;
}
