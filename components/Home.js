
import "./Home.css";

export default function Home() {
    return (
        <section className="home" id="home">

            <div className="home-content">

                <p className="home-greeting">
                    HELLO, I'M
                </p>

                <h1>
                    Debashis Kumar Das
                </h1>

                <h2>
                    Software Engineer | Full Stack Developer |  AI/ML Enthusiast
                </h2>

                <p className="home-description">
                    I am a passionate Software Engineer and Full Stack Developer with a strong interest in building modern, scalable, and user-friendly web applications. I enjoy developing both frontend and backend solutions, solving technical challenges, and continuously learning new technologies to create meaningful digital experiences.
                </p>

                <div className="home-social-buttons">

                    
<a
    href="https://github.com/debashis50"
    target="_blank"
    rel="noreferrer"
    className="social-btn github-btn"
>
    <svg viewBox="0 0 24 24" className="social-icon">
        <path
            fill="currentColor"
            d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.82 1.19 3.08 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
        />
    </svg>
    GitHub
</a>

<a
    href="https://www.linkedin.com/in/debashiskumar-das/"
    target="_blank"
    rel="noreferrer"
    className="social-btn linkedin-btn"
>
    <svg viewBox="0 0 24 24" className="social-icon">
        <path
            fill="currentColor"
            d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z"
        />
    </svg>
    LinkedIn
</a>


                    <a
                        href="mailto:debashiskumardas97@gmail.com"
                        className="social-btn personal-email-btn"
                    >
                        <span>✉</span> Personal Email
                    </a>

                    <a
                        href="mailto:official@example.com"
                        className="social-btn official-email-btn"
                    >
                        <span>✉</span> Official Email
                    </a>

                    <a
                        href="/resume/Debashis_Kumar_Das_Resume.pdf"
                        download
                        className="social-btn download-btn"
                    >
                        <span>↓</span> Download CV
                    </a>

                </div>

            </div>

            <div className="home-image">

                <img
                    src="/images/passport.png"
                    alt="Debashis Kumar Das"
                />

            </div>

        </section>
    );
}
