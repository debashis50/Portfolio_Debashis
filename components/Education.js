
import "./Education.css";

export default function Education() {
    return (
        <section className="education-section" id="education">
            <div className="education-container">

                <h2 className="education-title">Education</h2>

                <p className="education-subtitle">
                    My academic background and qualifications
                </p>

                <div className="education-card">

                    {/* University Logo */}
                    <div className="education-logo">
                        <img
                            src="/images/aiub-logo.jpg"
                            alt="AIUB University Logo"
                        />
                    </div>

                    {/* Education Details-University */}
                    <div className="education-details">

                        <div className="education-year">
                            2023 - 2027
                        </div>

                        <h3>
                            BSc in Computer Science & Engineering
                        </h3>

                        <h4>
                             <a
                              href="https://www.aiub.edu/"
                              target="_blank"
                              rel="noreferrer"
                              className="university-name-link"
                             >
                               American International University-Bangladesh (AIUB) ↗
                              </a>
                        </h4>

                        <p className="education-description">
                            Completed undergraduate studies in Computer
                            Science and Engineering, developing knowledge
                            in programming, software development, databases,
                            and information technology.
                        </p>

                    </div>

                </div>


{/* College Education */}
<div className="education-card">

    {/* College Logo */}
    <div className="education-logo">
        <img
            src="/images/ghior-college.png"
            alt="Ghior Govt. College Logo"
        />
    </div>

    {/* College Details */}
    <div className="education-details">

        <div className="education-year">
            2021
        </div>

        <h3>Higher Secondary Certificate (HSC)</h3>

        <h4>
            <a
                href="https://ghior.college.gov.bd/"
                target="_blank"
                rel="noreferrer"
                className="university-name-link"
            >
                Ghior Govt. College ↗
            </a>
        </h4>

        <p className="education-description">
            Completed Higher Secondary Education in Science,
            developing a strong foundation in Physics, Chemistry,
            Mathematics, and analytical problem-solving.
        </p>

    </div>

</div>

            </div>
        </section>
    );
}
