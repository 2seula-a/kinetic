import React, { useEffect, useState } from "react";
import { media } from "../utils/media.js";
import "../styles/services.css";

function HeroVideo({ video, fallback }) {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setMotionAllowed(!preference.matches);
      if (preference.matches) setPlaying(false);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return <div className="service-hero-video-frame">
    {fallback}
    {motionAllowed && <video className="service-hero-video" src={media(video)}
      autoPlay muted loop playsInline aria-hidden="true" data-playing={playing}
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => setPlaying(false)} />}
  </div>;
}

export function ServiceHero({ line, accent, copy, image, imageSrc, imageAlt = "", imageClassName, video, visual }) {
  const fallback = <img className={imageClassName} src={imageSrc ?? media(image)} alt={imageAlt} />;
  return <section className="service-hero reveal">
    <div><h1>{line}<br /><em>{accent}</em></h1><p>{copy}</p></div>
    {visual ?? (video ? <HeroVideo video={video} fallback={fallback} /> : fallback)}
  </section>;
}
