import "../Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-intro">
            <a href="#home" className="ed-footer-signature" aria-label="Muram — home">muram</a>
            <p>Software Engineering student · Always curious.</p>
            <a href="mailto:maramy636@gmail.com" className="footer-email">maramy636@gmail.com <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></a>
          </div>
          <div className="footer-navigation">
            <div className="footer-column"><span className="footer-column-title">Explore</span>
              <a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#gallery">Gallery</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
            </div>
            <div className="footer-column"><span className="footer-column-title">Connect</span>
              <a href="https://github.com/maramyaser" target="_blank" rel="noreferrer">GitHub <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></a>
              <a href="https://www.linkedin.com/in/muram-yaser-157326322" target="_blank" rel="noreferrer">LinkedIn <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></a>
              <a href={import.meta.env.BASE_URL + "CV.pdf"} target="_blank" rel="noreferrer">CV <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom"><p>© {new Date().getFullYear()} Muram.</p><a href="#home" className="back-to-top" aria-label="Back to top">↑</a></div>
      </div>
    </footer>
  );
}
