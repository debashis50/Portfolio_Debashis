
import "./Projects.css";

export default function Projects() {
    return (
        <section className="projects" id="projects">

            <div className="projects-heading">
                <p>MY RECENT WORK</p>
                <h2>Featured Projects</h2>
                <span>
                    Some of my recent work and practical projects.
                </span>
            </div>

            <div className="projects-container">

                {/* Project 1 */}

                <div className="project-card">

                    <div className="project-image">
                        <img
                            src="/images/projects/Student Management System.png"
                            alt="Project One"
                        />
                    </div>

                    <div className="project-info">

                        <h3>Student Management System</h3>

                        <p>
                            Developed a full-stack Student Management System using React, TypeScript, Spring Boot, and
                            MySQL. Implemented JWT-based authentication, role-based access control, student registration
                            and management, course enrollment, attendance, and academic management features. Con
                            tainerized the application using Docker and deployed it on AWS EC2 using Docker Compose.

                        </p>

                        <div className="project-tech">
                            <span>React.js</span>
                            <span>Java Spring Boot</span>
                            <span>MySQL</span>
                        </div>

                        <div className="project-buttons">
                            <a href="https://github.com/debashis50/student-management-system"
                                target="_blank"
                                rel="noreferrer">
                                GitHub
                            </a>

                            <a href="https://example.com/"
                                target="_blank"
                                rel="noreferrer">
                                Live Demo
                            </a>
                        </div>

                    </div>

                </div>


                {/* Project 2 */}

                <div className="project-card">

                    <div className="project-image">
                        <img
                            src="/images/projects/Village Roots Smart Farm.png"
                            alt="Project Two"
                        />
                    </div>

                    <div className="project-info">

                        <h3>Village Roots – A Smart Farm Management Solution</h3>

                        <p>
                            Developed a desktop-based smart farm management system using C# and .NET to streamline
                            farm operations. Implemented modules for crop, livestock, inventory, sales, and record man
                            agement with MS SQL, including CRUD operations, data validation, database integration, and an
                            interactive user interface.
                        </p>

                        <div className="project-tech">
                            <span>C#</span>
                            <span>.NET</span>
                            <span>MS SQL</span>
                        </div>

                        <div className="project-buttons">
                            <a href="https://github.com/debashis50/Village-Roots---A-Smart-Farm-Solution"
                                target="_blank"
                                rel="noreferrer">
                                GitHub
                            </a>

                            <a href="https://example.com/"
                                target="_blank"
                                rel="noreferrer">
                                Live Demo
                            </a>
                        </div>

                    </div>

                </div>


                {/* Project 3 */}

                <div className="project-card">

                    <div className="project-image">
                        <img
                            src="/images/projects/furniture-hub.png"
                            alt="Project Three"
                        />
                    </div>

                    <div className="project-info">

                        <h3>Furniture Hub - Online Furniture Store</h3>

                        <p>
                            Developed a desktop-based furniture management application using Java Swing and Object
                            Oriented Programming (OOP) principles. Implemented interactive GUI components, event handling, product management, data processing, input validation, and user-friendly navigation to
                            deliver a functional desktop application.
                        </p>

                        <div className="project-tech">
                            <span>JAVA</span>
                            <span>JAVA Swing</span>
                            <span>GUI</span>
                        </div>

                        <div className="project-buttons">
                            <a href="https://github.com/debashis50/Furniture-Hub"
                                target="_blank"
                                rel="noreferrer">
                                GitHub
                            </a>

                            <a href="https://example.com/"
                                target="_blank"
                                rel="noreferrer">
                                Live Demo
                            </a>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}
