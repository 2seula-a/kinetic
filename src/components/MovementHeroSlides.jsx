import React, { useEffect, useRef, useState } from "react";
import { publicAsset } from "../utils/media.js";

const slides = ["01", "02", "03", "04"].map((number) =>
  publicAsset(`images/MOVEMENT/KINETIC_MOVEMENT_HERO_${number}_FINAL.webp`),
);

export function MovementHeroSlides() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(true);
  const touchStart = useRef(null);
  const next = (active + 1) % slides.length;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setActive(next), 4000);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, next]);

  function handleSwipe(event) {
    const start = touchStart.current;
    const end = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !end) return;
    const x = end.clientX - start.clientX;
    const y = end.clientY - start.clientY;
    if (Math.abs(x) < 40 || Math.abs(x) <= Math.abs(y)) return;
    setActive((previous) => (previous + (x < 0 ? 1 : -1) + slides.length) % slides.length);
  }

  return (
    <div className="movement-hero-slides" role="group" aria-label="MOVEMENT 캠페인 이미지"
      onTouchStart={(event) => {
        const point = event.touches[0];
        touchStart.current = event.touches.length === 1 ? { clientX: point.clientX, clientY: point.clientY } : null;
      }}
      onTouchEnd={handleSwipe} onTouchCancel={() => { touchStart.current = null; }}>
      {slides.map((src, index) => (
        <img key={src} src={src} alt="" data-active={index === active}
          fetchPriority={index === 0 ? "high" : index === next ? "auto" : "low"}
          loading={index === active || index === next ? "eager" : "lazy"} />
      ))}
      <div className="movement-hero-indicators" role="group" aria-label="슬라이드 선택">
        {slides.map((src, index) => (
          <button key={src} type="button" aria-label={`이미지 ${index + 1} 보기`}
            aria-pressed={index === active} onClick={() => setActive(index)} />
        ))}
      </div>
    </div>
  );
}
