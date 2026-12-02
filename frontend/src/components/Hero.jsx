import profileImage from "../assets/profile.png";
function Github() {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.94.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.8 10.8 0 0 1 5.62 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.24 2.7.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.33-2.64 5.28-5.15 5.56.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>;
}
function Linkedin() {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.3c0-1.3-.5-2.1-1.6-2.1-1.2 0-1.9.8-1.9 2.1V19h-3V9h3v1.4a3.5 3.5 0 0 1 6.5 1.9V19Z"/></svg>;
}
function Mail() {
  return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7L22 6"/></svg>;
}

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
