import profileImage from "../assets/profile.png";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="ed-hero">
      <div className="ed-hero-copy">
        <h1 className="ed-signature">muram</h1>
        <h2>Software engineer</h2>
        <p>Exploring technology, building ideas, and discovering what's possible.</p>
        <div className="ed-actions">
          <a className="ed-button" href={import.meta.env.BASE_URL + "CV.pdf"} target="_blank" rel="noopener noreferrer">View CV</a>
          <a className="ed-button" href="#about">About Me</a>
        </div>
        <div className="ed-socials">
          <a href="https://github.com/maramyaser" aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={23}/></a>
          <a href="https://www.linkedin.com/in/muram-yaser-157326322" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={23}/></a>
          <a href="mailto:maramy636@gmail.com" aria-label="Email"><Mail size={23}/></a>
        </div>
      </div>
      <div className="ed-portrait">
        <div className="ed-portrait-backdrop ed-texture" aria-hidden="true"/>
        <img src={profileImage} alt="Muram" fetchPriority="high"/>
      </div>
    </section>
  );
}
