import React, { useEffect, useRef, useState } from "react";
import { media, publicAsset } from "../utils/media.js";

export function Hero() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [autoPlay, setAutoPlay] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (!video.current) return;
      setAutoPlay(!preference.matches);
      if (preference.matches) video.current.pause();
      else video.current.play().catch(() => {});
    };
    sync();
    preference.addEventListener?.("change", sync);
    return () => preference.removeEventListener?.("change", sync);
  }, []);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <video
        ref={video}
        autoPlay={autoPlay}
        muted
        loop
        playsInline
        poster={publicAsset("images/KINETIC_HOME_HERO_READY_TO_MOVE.webp")}
        src={media("kinetic-home-hero.mp4")}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-hidden="true"
      />
      <div className="hero-content">
        <p className="eyebrow">
          <span /> KINETIC PERFORMANCE
        </p>
        <h1 id="hero-title">
          <span>MOVE BEYOND</span>
          <br />
          <em>LIMITS.</em>
        </h1>
        <p className="hero-copy">한계를 넘어, 새로운 움직임으로.</p>
        <p className="hero-copy hero-intro">
          자신만의 속도로 움직이고, 함께 도전하며, 더 나은 내일을 만들어갑니다.
        </p>
        <button
          className="cta"
          type="button"
          onClick={() =>
            document.getElementById("categories")?.scrollIntoView()
          }
        >
          EXPLORE MOVEMENT
          <br />
          움직임 탐색하기
        </button>
      </div>
      <button
        className="motion-control"
        type="button"
        onClick={() =>
          playing
            ? video.current?.pause()
            : video.current?.play().catch(() => {})
        }
      >
        {playing ? "영상 일시정지" : "영상 재생"}
      </button>
    </section>
  );
}

export function Ticker() {
  const reduced = globalThis.window?.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const [motion, setMotion] = useState(!reduced);
  return (
    <div className="ticker">
      <div
        className={motion ? "ticker-track" : "ticker-track paused"}
        aria-label="KINETIC 브랜드 메시지"
      >
        {[0, 1].map((copy) => (
          <div className="ticker-group" key={copy} aria-hidden="true">
            {[
              "MOVE BEYOND LIMITS",
              "FIND YOUR MOVEMENT",
              "OWN THE PACE",
              "STRONGER TOGETHER",
              "ALWAYS IN MOTION",
            ].map((message) => (
              <span key={message}>
                {message} <b>✦</b>
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setMotion((value) => !value)}
        aria-label={motion ? "흐르는 텍스트 일시정지" : "흐르는 텍스트 재생"}
      >
        {motion ? "Ⅱ" : "▶"}
      </button>
    </div>
  );
}
