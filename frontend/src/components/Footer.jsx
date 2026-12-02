import "../Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-intro">
            <a href="#home" className="ed-footer-signature" aria-label="Muram — home">muram</a>
            <p>Software Engineering student · Always curious.</p>
            <a href="mailto:maramy636@gmail.com" className="footer-email">maramy636@gmail.com ↗</a>
          </div>
          <div className="footer-navigation">
            <div className="footer-column"><span className="footer-column-title">Explore</span>
              <a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#gallery">Gallery</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
            </div>
            <div className="footer-column"><span className="footer-column-title">Connect</span>
              <a href="https://github.com/maramyaser" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/muram-yaser-157326322" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={import.meta.env.BASE_URL + "CV.pdf"} target="_blank" rel="noreferrer">CV ↗</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom"><p>© {new Date().getFullYear()} Muram.</p><a href="#home" className="back-to-top" aria-label="Back to top">↑</a></div>
      </div>
    </footer>
  );
}
