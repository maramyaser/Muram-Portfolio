import { useEffect, useRef, useState } from "react";

const sections = ["about", "projects", "experience", "gallery", "skills", "contact"];

export default function CurtainCord() {
  const [position, setPosition] = useState(null);
  const [pull, setPull] = useState(0);
  const drag = useRef(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const wrapper = document.querySelector(".ed-page");
        const backdrop = document.querySelector(".ed-portrait-backdrop");
        const about = document.getElementById("about");
        if (!wrapper || !backdrop || !about) return;
        const origin = wrapper.getBoundingClientRect();
        const anchor = backdrop.getBoundingClientRect();
        const start = anchor.bottom - origin.top;
        const minTip = Math.max(start + 150, about.getBoundingClientRect().top - origin.top + 150);
        const end = wrapper.scrollHeight - 130;
        const tip = Math.min(end, Math.max(minTip, window.innerHeight * .54 - origin.top));
        setPosition({ top: start, left: anchor.left - origin.left + anchor.width * .79, length: Math.max(30, tip - start) });
      });
    };
    const observer = new ResizeObserver(update);
    const wrapper = document.querySelector(".ed-page");
    if (wrapper) observer.observe(wrapper);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function next() {
    const target = sections.map(id => document.getElementById(id)).find(el => el && el.getBoundingClientRect().top > 100);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (target) target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    else document.getElementById("home")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  }

  if (!position) return null;
  return (
    <div className="ed-cord" style={{ top: position.top, left: position.left, "--cord-length": position.length + pull + "px" }}>
      <span className="ed-rope ed-rope-main" aria-hidden="true"/>
      <span className="ed-rope ed-rope-short" aria-hidden="true"/>
      <button type="button" className="ed-pull" aria-label="Pull to explore next section" title="Pull to explore"
        onPointerDown={e => { if (e.button !== 0) return; drag.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={e => { if (drag.current !== null) setPull(Math.max(0, Math.min(65, e.clientY - drag.current))); }}
        onPointerUp={e => { const distance = drag.current === null ? 0 : e.clientY - drag.current; drag.current = null; setPull(0); if (distance > 24) { suppressClick.current = true; next(); } }}
        onPointerCancel={() => { drag.current = null; setPull(0); }}
        onClick={e => { if (suppressClick.current && e.detail !== 0) { suppressClick.current = false; return; } suppressClick.current = false; next(); }}>
        <span className="ed-ring" aria-hidden="true"/>
        <span className="ed-tassel" aria-hidden="true"><i/><b/></span>
      </button>
    </div>
  );
}
