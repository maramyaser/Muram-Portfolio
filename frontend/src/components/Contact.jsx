import { useReveal } from "../hooks/useReveal";
import "../Contact.css";

// Swap these for your real links.
const SOCIALS = [
    { name: "GitHub", href: "https://github.com/maramyaser" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/muram-yaser-157326322" },
];

function Contact() {
    const [ref, isVisible] = useReveal({ threshold: 0.3 });

    return (
        <section id="contact" className="section-contact">





            <div
                className={`contact-box reveal-up ${isVisible ? "in-view" : ""}`}
                ref={ref}
            >
                <p className="section-title-eyebrow">07 / LET'S CONNECT</p>
                <h2>Let's start a <em>conversation.</em></h2>
                <p className="contact-copy">
                    I'm always open to discussing new opportunities,
                    collaborations, or just talking about software and AI.
                </p>

                <a
                   href="mailto:maramy636@gmail.com?subject=Hello%20Muram"
                   className="contact-cta"
                 >
                    <span>Say Hello <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></span>
                </a>

                <div className="contact-socials">
                    {SOCIALS.map((social) => (
                        <a
                            key={social.name}
                            href={social.href}
                            target={social.href.startsWith("http") ? "_blank" : undefined}
                            rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                        >
                            {social.name}
                        </a>
                    ))}
                </div>
            </div>

        </section>
    );
}

export default Contact;