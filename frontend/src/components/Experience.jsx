import { useReveal } from "../hooks/useReveal";
import "../Experience.css";


import { JOURNEY } from "../data/experience";
import Lightbox from "./Lightbox";
import { useState } from "react";

function JourneyNode({ item, index, openImages }) {
    const [ref, isVisible] = useReveal({
        threshold: 0.2,
    });

    return (
        <article
            ref={ref}
            className={`
                journey-node
                ${item.type}
                reveal-up
                ${isVisible ? "in-view" : ""}
            `}
            style={{
                "--stagger": index,
            }}
        >

            <div className="journey-star">
                <span>{String(index + 1).padStart(2, "0")}</span>
            </div>


            <div className="journey-card">

                <div className="journey-card-top">

                    <span className="journey-type">
                        {item.type === "experience"
                            ? "EXPERIENCE"
                            : "CERTIFICATION"}
                    </span>

                    <span className="journey-period">
                        {item.period}
                    </span>

                </div>


                <h3>
                    {item.title}
                </h3>


                <span className="journey-organization">
                    {item.organization}
                </span>


                <p>
                    {item.description}
                </p>
                {item.images?.length > 0 && <button type="button" className="certificate-view-btn" onClick={() => openImages(item.images.map((src, i) => ({src, caption: `${item.title} — ${i + 1}`})))}>View {item.type === "certificate" ? "certificate" : "photos"} <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></button>}

            </div>

        </article>
    );
}


function Experience() {
    const [selectedImages, setSelectedImages] = useState(null);
    const [imageIndex, setImageIndex] = useState(0);

    const [titleRef, titleVisible] = useReveal();


    return (
        <section
            id="experience"
            className="section-experience"
        >





            {/* Header */}

            <div
                ref={titleRef}
                className={`
                    section-title
                    reveal-up
                    ${titleVisible ? "in-view" : ""}
                `}
            >

                <p>
                    04 / MY JOURNEY
                </p>

                <h2>
                    Experience &amp; <em>certifications.</em>
                </h2>

                <span className="journey-subtitle">
                    A record of the things I've learned,
                    built, and achieved.
                </span>

            </div>


            {/* Constellation */}

            <div className="journey-space">
                {JOURNEY.map((item, index) => (
                    <JourneyNode
                        key={item.id}
                        item={item}
                        index={index}
                        openImages={(images) => { setSelectedImages(images); setImageIndex(0); }}
                    />
                ))}

            </div>
            {selectedImages && <Lightbox images={selectedImages} index={imageIndex} onChange={setImageIndex} onClose={() => setSelectedImages(null)} />}
        </section>
    );
}


export default Experience;