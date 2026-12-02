import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ExpandableList } from "../components/ExpandableList.jsx";
import { goods, goodsCategories } from "../data/goods.js";
import { media, publicAsset } from "../utils/media.js";
import "../styles/goods.css";

const photography = {
  hero: "goods-hero.png",
  catalog: "goods-catalog.png",
  motion: "goods-motion.png",
};
const scenes = [
  ["RUNNING", "자신의 페이스로 달리는 러너"],
  ["STRENGTH", "짐에서 근력운동 중인 선수"],
  ["GROUP TRAINING", "야외에서 함께 운동하는 크루"],
  ["EVERYDAY MOTION", "운동 장비를 챙겨 도심을 걷는 사람"],
];

function GoodsPhoto({ series, cell, label }) {
  const columns = series === "catalog" ? 4 : 2;
  const rows = series === "catalog" ? 3 : 2;
  return <span className={`goods-photo goods-photo--${series}`}
    role={label ? "img" : undefined} aria-label={label} aria-hidden={!label || undefined}
    style={{
      backgroundImage: `url("${media(photography[series])}")`,
      backgroundSize: `${columns * 100}% ${rows * 100}%`,
      backgroundPosition: `${(cell % columns) * 100 / (columns - 1)}% ${Math.floor(cell / columns) * 100 / (rows - 1)}%`,
    }} />;
}

function ProductImage({ item, variant }) {
  return <img key={variant.file} className="goods-product-image" loading="lazy"
    src={publicAsset(`images/GOODS/${variant.file}`)} alt={`${item.label} — ${variant.label}`} />;
}

function GoodsCard({ item, variant, onColor, onOpen }) {
  return <article className="content-card goods-card">
    <button className="goods-card-image" type="button" aria-label={`${item.label} 상세 보기`} onClick={onOpen}>
      <ProductImage item={item} variant={variant} />
    </button>
    <div className="goods-card-copy">
      <p className="goods-card-category">{item.category}</p>
      <h3>{item.name}</h3>
      <div className="goods-color-controls">
        <p>다른 색상 보기</p>
        <div className="goods-swatches" role="group" aria-label={`${item.label} 색상`}>
          {item.variants.map((option) => <button className="goods-swatch" key={option.key} type="button"
            aria-label={option.label} title={option.label} aria-pressed={option.key === variant.key}
            onClick={() => onColor(option.key)}>
            <span aria-hidden="true" style={{ background: `linear-gradient(90deg, ${option.shades[0]} 50%, ${option.shades[1]} 50%)` }} />
          </button>)}
        </div>
      </div>
    </div>
  </article>;
}

function GoodsDetail({ item, variant, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);

  return <dialog ref={dialog} className="goods-dialog" onClose={onClose} aria-labelledby="goods-detail-title">
    <div className="goods-dialog-heading">
      <p className="eyebrow">{item.category}</p>
      <button className="plain-button" type="button" onClick={() => dialog.current.close()} autoFocus>닫기</button>
    </div>
    <h2 id="goods-detail-title">{item.name}</h2>
    <p>{item.label} · {item.description}</p>
    <div className="goods-detail-photos">
      <ProductImage item={item} variant={variant} />
      <GoodsPhoto series="motion" cell={item.lifestyle} label="컬렉션 스타일링 화보" />
    </div>
    <dl><div><dt>컬러</dt><dd>{variant.label}</dd></div></dl>
  </dialog>;
}

export function GoodsPage() {
  const [category, setCategory] = useState("ALL");
  const [selected, setSelected] = useState(null);
  const [selectedColors, setSelectedColors] = useState({});
  const collection = useRef(null);
  const items = goods.filter((item) => category === "ALL" || item.category === category);
  const currentVariant = (item) => item.variants.find(({ key }) => key === selectedColors[item.id]) ?? item.variants[0];

  return <div className="goods-page">
    <section className="goods-hero reveal">
      <img src={media(photography.hero)} alt="KINETIC 컬렉션을 착용하고 함께 달리는 두 러너" />
      <div className="goods-hero-copy">
        <p className="eyebrow">KINETIC OFFICIAL GOODS</p>
        <h1>WEAR THE<br /><em>MOVEMENT.</em></h1>
        <p>움직임을 입다. 우리의 에너지를 일상에서도 함께하세요.</p>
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
      <p className="goods-note">컬러 스와치를 선택해 같은 굿즈의 다른 색상을 살펴보세요.</p>
      <ExpandableList key={category} items={items}>{(visible) => <div className="content-grid goods-grid">
        {visible.map((item) => <GoodsCard key={item.id} item={item} variant={currentVariant(item)}
          onColor={(key) => setSelectedColors((previous) => ({ ...previous, [item.id]: key }))}
          onOpen={() => setSelected(item)} />)}
      </div>}</ExpandableList>
    </section>
    <section className="section goods-design reveal">
      <GoodsPhoto series="catalog" cell={11} label="굿즈 원단과 지퍼, 로고 디테일" />
      <div><h2>MADE FOR <em>MOVEMENT.</em></h2>
        <dl>{[["PERFORMANCE", "움직임을 고려한 디자인"], ["COMFORT", "편안한 착용감"], ["IDENTITY", "KINETIC만의 브랜드 정체성"]].map(([title, copy]) => (
          <div key={title}><dt>{title}</dt><dd>{copy}</dd></div>
        ))}</dl>
      </div>
    </section>
    <section className="section goods-editorial reveal">
      <h2>KINETIC <em>IN MOTION.</em></h2>
      <div className="goods-scenes">{scenes.map(([title, alt], cell) => <figure key={title}>
        <GoodsPhoto series="motion" cell={cell} label={alt} /><figcaption>{title}</figcaption>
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
    {selected && <GoodsDetail item={selected} variant={currentVariant(selected)} onClose={() => setSelected(null)} />}
  </div>;
}
