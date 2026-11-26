import React from "react";
import { media } from "../utils/media.js";
import "../styles/services.css";

export function ServiceHero({ line, accent, copy, image }) {
  return <section className="service-hero reveal">
    <div><h1>{line}<br /><em>{accent}</em></h1><p>{copy}</p></div>
    <img src={media(image)} alt="" />
  </section>;
}
