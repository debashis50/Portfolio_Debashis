
import Link from "next/link";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-content">

                    {/* Portfolio */}
                    <div className="footer-column footer-about">
                        <h2>Portfolio</h2>

                        <p>Debashis Kumar Das</p>

                        <p>
                            Building innovative solutions with technology,
                            data analysis, and modern digital skills.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-column">
                        <h3>Quick Links</h3>

                        <Link href="/">Home</Link>
                        <Link href="/education">Education</Link>
                        <Link href="/skills">Skills</Link>
                        <Link href="/#experience">Experience</Link>
                    </div>

                    {/* More */}
                    <div className="footer-column">
                        <h3>More</h3>

                        <Link href="/projects">Projects</Link>
                        <Link href="/certifications">Certifications</Link>
                        <Link href="/contact">Contact</Link>

                        <a
                            href="/resume/Debashis_Kumar_Das_CV.pdf"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Download CV
                        </a>
                    </div>

                    {/* Contact */}
                    <div className="footer-column footer-contact">
                        <h3>Contact</h3>

                        <a
                            href="mailto:debashiskumardas97@gmail.com"
                            className="footer-contact-item"
                        >
                            <span className="gmail-icon">✉</span>
                            debashiskumardas97@gmail.com
                        </a>

                        <a
                            href="https://wa.me/8801890356627"
                            target="_blank"
                            rel="noreferrer"
                            className="footer-contact-item"
                        >
                            <span className="whatsapp-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.52 3.48A11.87 11.87 0 0 0 12.07 0C5.5 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.78 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.23-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.9-9.9a9.82 9.82 0 0 1 7.01 2.91 9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.8-1.49-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.3 1.27.49 1.7.62.71.22 1.36.19 1.87.11.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
                                </svg>
                            </span>
                            +880 1890356627
                        </a>

                        <div className="footer-contact-item">
                            <span className="location-icon">📍</span>
                            Kuril Biswaroad, Vatara,
                            Dhaka, Bangladesh
                        </div>
                    </div>

                </div>

                
{/* Social Media */}
<div className="footer-social">

    {/* GitHub */}
    <a
        href="https://github.com/debashis50"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
    >
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z"/>
        </svg>
    </a>

    {/* LinkedIn */}
    <a
        href="https://www.linkedin.com/in/debashiskumar-das/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
    >
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.26ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/>
        </svg>
    </a>

    {/* Twitter X */}
    <a
        href="https://x.com/YOUR_USERNAME"
        target="_blank"
        rel="noreferrer"
        aria-label="Twitter X"
    >
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.3L1.8 2h6.4l4.43 6.75L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.4L17.8 20Z"/>
        </svg>
    </a>

    {/* Email */}
    <a
        href="mailto:debashiskumardas97@gmail.com"
        aria-label="Email"
    >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="5" width="18" height="14" rx="2"/>
            <path d="m3 7 9 6 9-6"/>
        </svg>
    </a>

</div>


                {/* Copyright */}
                <div className="footer-bottom">
                    <p>
                        © 2026 Debashis Kumar Das.
                        All Rights Reserved.
                    </p>
                </div>

            </div>

        </footer>
    );
}
