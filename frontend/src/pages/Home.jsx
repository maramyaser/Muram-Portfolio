import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import CurtainCord from "../components/CurtainCord";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Gallery from "../components/Gallery";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import "../editorial.css";

export default function Home() {
  return (
    <main className="ed-page">
      <div className="ed-opening">
        <Navbar />
        <Hero />
        <About />
      </div>
      <Projects />
      <Experience />
      <Gallery />
      <Skills />
      <Contact />
      <Footer />
      <CurtainCord />
    </main>
  );
}
