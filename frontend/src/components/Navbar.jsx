import { useEffect, useState } from "react";

const links = [
  ["Home", "home"], ["About", "about"], ["Projects", "projects"],
  ["Experience", "experience"], ["Gallery", "gallery"], ["Skills", "skills"], ["Contact", "contact"],
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.35;
        let current = "home";
        for (const [, id] of links) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= line) current = id;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <nav className="ed-nav" aria-label="Main navigation">
      {links.map(([label, id]) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
