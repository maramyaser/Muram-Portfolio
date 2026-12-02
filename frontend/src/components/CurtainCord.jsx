import { useEffect, useRef, useState } from "react";

const sections = ["about", "projects", "experience", "gallery", "skills", "contact"];

export default function CurtainCord() {
  const cordRef = useRef(null);
  const pullRef = useRef(0);
  const drag = useRef(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const wrapper = document.querySelector(".ed-page");
    const backdrop = document.querySelector(".ed-portrait-backdrop");
    const about = document.getElementById("about");
    const el = cordRef.current;
    if (!wrapper || !backdrop || !about || !el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, current = null, geometry = null;
    function measure() {
      const origin = wrapper.getBoundingClientRect();
      const anchor = backdrop.getBoundingClientRect();
      const mobile = window.innerWidth <= 760;
      const start = anchor.bottom - origin.top - 32;
      geometry = {
        start,
        min: Math.max(start + 125, about.getBoundingClientRect().top - origin.top + 125),
        max: wrapper.scrollHeight - 210,
        pageTop: origin.top + window.scrollY,
      };
      el.style.top = start + "px";
      el.style.left = (mobile ? wrapper.clientWidth - 58 : Math.min(wrapper.clientWidth - 112, anchor.left - origin.left + anchor.width * .72)) + "px";
      schedule();
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(tick); }
    function tick(now) {
      frame = 0;
      if (!geometry) return;
      const g = geometry;
      const target = Math.max(50, Math.min(g.max, Math.max(g.min, window.scrollY - g.pageTop + window.innerHeight * .54)) - g.start) + pullRef.current;
      const dt = last ? Math.min(now - last, 50) : 16.7;
      last = now;
      current = current === null || reduced.matches ? target : current + (target - current) * (1 - Math.exp(-dt / 75));
      if (Math.abs(target - current) < .3) current = target;
      el.style.setProperty("--cord-length", current + "px");
      el.style.visibility = "visible";
      if (current !== target || drag.current !== null) schedule();
      else last = 0;
    }
    const observer = new ResizeObserver(measure);
    observer.observe(wrapper);
    observer.observe(backdrop);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    const wake = () => schedule();
    el.addEventListener("pointermove", wake);
    el.addEventListener("pointerup", wake);
    el.addEventListener("pointercancel", wake);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      el.removeEventListener("pointermove", wake);
      el.removeEventListener("pointerup", wake);
      el.removeEventListener("pointercancel", wake);
    };
  }, []);

  function next() {
    const target = sections.map(id => document.getElementById(id)).find(el => el && el.getBoundingClientRect().top > 100);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (target) target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    else document.getElementById("home")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <div className="ed-cord" ref={cordRef} style={{ visibility: "hidden" }}>
      <span className="ed-rope ed-rope-main" aria-hidden="true"/>
      <span className="ed-rope ed-rope-short" aria-hidden="true"/>
      <button type="button" className="ed-pull" aria-label="Pull to explore next section"
        onPointerDown={e => { if (e.button !== 0) return; drag.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={e => { if (drag.current !== null) pullRef.current = Math.max(0, Math.min(65, e.clientY - drag.current)); }}
        onPointerUp={e => { const distance = drag.current === null ? 0 : e.clientY - drag.current; drag.current = null; pullRef.current = 0; if (distance > 24) { suppressClick.current = true; next(); } }}
        onPointerCancel={() => { drag.current = null; pullRef.current = 0; }}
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
      </button>
    </div>
  );
}
