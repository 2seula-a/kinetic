import React, { useRef, useState } from "react";
import { media } from "../utils/media.js";

export function Campaign({ video = "campaign.mp4", poster = "training.webp", widescreen = false } = {}) {
  const campaign = useRef(null);
  const [hasPlayed, setHasPlayed] = useState(false);
  return (
    <section className="campaign reveal" id="campaign">
      <div className="campaign-copy">
        <p className="eyebrow">THE KINETIC CAMPAIGN</p>
        <h2>
          OWN
          <br />
          THE PACE.
        </h2>
        <p>남의 속도가 아닌, 나만의 움직임으로.</p>
        <button
          className="cta"
          type="button"
          onClick={() => {
            campaign.current?.scrollIntoView({ block: "center" });
            campaign.current?.play().catch(() => {});
          }}
        >
          캠페인 재생
        </button>
      </div>
      <video
        className={widescreen ? `campaign-widescreen${hasPlayed ? "" : " campaign-poster"}` : undefined}
        ref={campaign}
        controls
        playsInline
        preload="none"
        poster={media(poster)}
        onPlaying={() => setHasPlayed(true)}
        onEmptied={() => setHasPlayed(false)}
        src={media(video)}
        aria-label="OWN THE PACE 캠페인 영상"
      />
    </section>
  );
}
