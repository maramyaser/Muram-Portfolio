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
        const minTip = Math.max(start + 125, about.getBoundingClientRect().top - origin.top + 125);
        const end = wrapper.scrollHeight - 210;
        const tip = Math.min(end, Math.max(minTip, window.innerHeight * .54 - origin.top));
        setPosition({ top: start, left: anchor.left - origin.left + anchor.width * .72, length: Math.max(30, tip - start) });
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
        <svg className="ed-handle-art" viewBox="0 0 130 176" aria-hidden="true">
          <defs>
            <linearGradient id="cord-silk" x1="0" x2="1"><stop stopColor="#34472f"/><stop offset=".25" stopColor="#879c70"/><stop offset=".48" stopColor="#c0cba2"/><stop offset=".7" stopColor="#758b5d"/><stop offset="1" stopColor="#34472f"/></linearGradient>
            <linearGradient id="cord-ring" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c5d1a8"/><stop offset=".45" stopColor="#61784e"/><stop offset=".8" stopColor="#354b31"/><stop offset="1" stopColor="#9eaf80"/></linearGradient>
          </defs>
          <path d="M34 36 L34 50" stroke="url(#cord-silk)" strokeWidth="14" strokeLinecap="round"/>
          <circle cx="34" cy="76" r="23" fill="none" stroke="#354b31" strokeWidth="13"/>
          <circle cx="34" cy="76" r="23" fill="none" stroke="url(#cord-ring)" strokeWidth="10"/>
          <circle cx="34" cy="76" r="23" fill="none" stroke="#d4dfb9" strokeOpacity=".4" strokeWidth="1.4" strokeDasharray="2 4"/>
          <ellipse cx="78" cy="12" rx="13" ry="12" fill="url(#cord-silk)" stroke="#43573f"/>
          <path d="M70 23 Q78 18 86 23 L89 42 Q78 47 67 42Z" fill="url(#cord-silk)" stroke="#43573f"/>
          <path d="M68 41 Q66 86 49 157 Q78 166 108 157 Q91 86 88 41Z" fill="url(#cord-silk)"/>
          {Array.from({length: 31}, (_, i) => <path key={i} d={`M${68+i*20/30} 43 Q${66+i*24/30} 92 ${49+i*59/30} ${157 + Math.sin(i/30*Math.PI)*4}`} fill="none" stroke={i%3===0?"#d0dbb0":i%3===1?"#34492f":"#82976b"} strokeWidth=".8" opacity=".85"/>)}
          {[27,31,35,39].map(y=><path key={y} d={`M69 ${y} Q78 ${y+4} 87 ${y}`} fill="none" stroke="#c5d1a8" strokeWidth="1.8"/>)}
        </svg>
        <span className="ed-pull-hint">Pull to explore ↓</span>
      </button>
    </div>
  );
}
