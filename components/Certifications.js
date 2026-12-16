
import "./Certifications.css";

export default function Certifications() {
    return (
        <section className="certifications-section" id="certifications">

            <div className="certifications-container">

                <h2 className="certifications-title">
                    Certifications & Achievements
                </h2>

                <p className="certifications-subtitle">
                    Professional certifications, technical training,
                    and academic achievements.
                </p>

                <div className="certifications-grid">

                    {/* Certificate 1 */}
                    <div className="certification-card">

                        <div className="certificate-image">
                            <img
                                src="/images/certificates/Software Engineering.png"
                                alt="Certificate 1"
                            />
                        </div>

                        <div className="certificate-details">

                            <span className="certificate-category">
                                Technical Certification
                            </span>

                            <h3>Software Engineering</h3>

                            <p>
                                Gained foundational knowledge of software development principles, engineering practices, system design, and the software development lifecycle.
                            </p>

                            <span className="certification-year">
                                12 October 2023
                            </span>

                            <a
                                href="/images/certificates/Software Engineering.png"
                                target="_blank"
                                rel="noreferrer"
                                className="certificate-button"
                            >
                                View Certificate ↗
                            </a>

                        </div>
                    </div>

                    {/* Certificate 2 */}
                    <div className="certification-card">

                        <div className="certificate-image">
                            <img
                                src="/images/certificates/cyber security fundamental.jpeg"
                                alt="Certificate 2"
                            />
                        </div>

                        <div className="certificate-details">

                            <span className="certificate-category">
                                Technical Certification
                            </span>

                            <h3>Cybersecurity Fundamentals for aspiring security professionals</h3>

                            <p>
                                Learned essential cybersecurity concepts, common security threats, risk awareness, and fundamental practices for protecting digital systems.
                            </p>

                            <span className="certification-year">
                                25 January 2025
                            </span>

                            <a
                                href="/images/certificates/cyber security fundamental.jpeg"
                                target="_blank"
                                rel="noreferrer"
                                className="certificate-button"
                            >
                                View Certificate ↗
                            </a>

                        </div>
                    </div>

                    {/* Certificate 3 */}
                    <div className="certification-card">

                        <div className="certificate-image">
                            <img
                                src="/images/certificates/digital marketing.png"
                                alt="Certificate 3"
                            />
                        </div>

                        <div className="certificate-details">

                            <span className="certificate-category">
                                Professional Development
                            </span>

                            <h3>Fundamentals of Digital Marketing</h3>

                            <p>
                                Developed an understanding of digital marketing strategies, online branding, social media marketing, SEO, and audience engagement.
                            </p>

                            <span className="certification-year">
                                26 March 2024
                            </span>

                            <a
                                href="/images/certificates/digital marketing.png"
                                target="_blank"
                                rel="noreferrer"
                                className="certificate-button"
                            >
                                View Certificate ↗
                            </a>

                        </div>
                    </div>

                    {/* Certificate 4 */}
                    <div className="certification-card">

                        <div className="certificate-image">
                            <img
                                src="/images/certificates/ielts master class.png"
                                alt="Certificate 4"
                            />
                        </div>

                        <div className="certificate-details">

                            <span className="certificate-category">
                                Professional Development
                            </span>

                            <h3>IELTS Master Class</h3>

                            <p>
                                Strengthened English language proficiency through focused practice in listening, reading, writing, and speaking skills.
                            </p>

                            <span className="certification-year">
                                30 December 2025
                            </span>

                            <a
                                href="/images/certificates/ielts master class.png"
                                target="_blank"
                                rel="noreferrer"
                                className="certificate-button"
                            >
                                View Certificate ↗
                            </a>

                        </div>
                    </div>

                    {/* Certificate 5 
                    <div className="certification-card">

                        <div className="certificate-image">
                            <img
                                src="/images/certificates/certificate-5.png"
                                alt="Certificate 5"
                            />
                        </div>

                        <div className="certificate-details">

                            <span className="certificate-category">
                                Professional Certification
                            </span>

                            <h3>Your Certificate Title</h3>

                            <p>
                                Add your certification details, provider,
                                and the skills you gained.
                            </p>

                            <span className="certification-year">
                                Your Year
                            </span>

                            <a
                                href="/images/certificates/certificate-5.png"
                                target="_blank"
                                rel="noreferrer"
                                className="certificate-button"
                            >
                                View Certificate ↗
                            </a>

                        </div> 
                    </div> */}

                </div>

            </div>

        </section>
    );
}
