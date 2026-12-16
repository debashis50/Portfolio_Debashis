
import "./Experience.css";

export default function Experience() {
    return (
        <section className="experience" id="experience">

            <div className="experience-heading">
                <p>MY PROFESSIONAL JOURNEY</p>
                <h2>Work Experience</h2>
                <span>
                    My professional experience and contributions.
                </span>
            </div>

            <div className="experience-container">

                <div className="experience-card">

                    <div className="experience-date">
                        <span>Oct 2026 - Present</span>
                    </div>

                    <div className="experience-info">

                        <h3>Trainee Software Engineer</h3>

                        <h4>Pridesys IT Ltd.</h4>

                        <p className="experience-location">
                            Panthapath, Kawran Bazar, Dhaka- 1215, Bangladesh.
                        </p>

                        <p className="experience-description">
                            At Pridesys IT, I contribute to software development activities by collaborating with team members, supporting development tasks, and working on practical technical solutions. I focus on understanding project requirements, improving application functionality, troubleshooting issues, and continuously developing my technical skills while contributing to the team's goals.
                        </p>

                        <h5>Key Responsibilities:</h5>

                        <ul>
                           <li> Developing full-stack web application features using Java, Spring Boot, and React.js in a professional software development environment.</li>

                           <li>Building RESTful APIs and working with relational databases (MySQL and PostgreSQL) for data modeling, querying, and persistence.</li>

                           <li> Collaborating with senior engineers through code reviews, team discussions, and agile-style task delivery to follow industry best practices.</li>
                        </ul>

                    </div>

                </div>

                <div className="experience-card">

                    <div className="experience-date">
                        <span>Oct 2026 - Present</span>
                    </div>

                    <div className="experience-info">

                        <h3>International Business Relations Executive (Remote) </h3>

                        <h4>3S Medi Care International</h4>

                        <p className="experience-location">
                            2/1,Block C, Mirpur 2, Dhaka 1216, Bangladesh.
                        </p>

                        <p className="experience-description">
                            As International Business Relations Executive at 3S Medi Care International in Dhaka, I build partnerships between our medical travel company and hospitals abroad, mainly in Thailand, India and China. I reach out to hospital international teams, present our partnership proposal, and follow up until the right decision-maker is on the line. I then move discussions toward online meetings, documentation and B2B agreements.
                        </p>

                        <h5>Key Responsibilities:</h5>

                        <ul>
                            <li> Communicated directly with business executives of international hospitals to discuss and ex
                            plore potential business partnership opportunities.</li>

                            <li>Discussed partnership proposals, services, and collaboration processes with representatives
                            from international hospitals to facilitate successful onboarding and business partnerships.</li>

                            <li>Managedcross-border communication and follow-ups with international hospital stakeholders
                            to strengthen partnerships and maintain long-term business relationships.</li>
                        </ul>

                    </div>

                </div>

            </div>

        </section>
    );
}
