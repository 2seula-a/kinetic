import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useReveal() {
  const location = useLocation();
  useEffect(() => {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { targets.forEach((target) => target.classList.add("visible")); return undefined; }
    const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => { if (isIntersecting) { target.classList.add("visible"); observer.unobserve(target); } }), { threshold: 0.13 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [location.pathname, location.search]);
}
