
import "./Skills.css";

export default function Skills() {
    return (
        <section className="skills" id="skills">

            <div className="skills-heading">
                <p>WHAT I CAN DO</p>
                <h2>Skills & Expertise</h2>
                <span>
                    Technologies, tools and professional capabilities.
                </span>
            </div>

       
<div className="skills-container">

    {/* Programming Languages */}
    <div className="skill-card">
        <div className="skill-icon blue">
            &lt;/&gt;
        </div>
        <h3>Programming Languages</h3>
        <div className="skill-list">
            <span>Java</span>
            <span>C</span>
            <span>C++</span>
            <span>C#</span>
            <span>TypeScript</span>
            <span>JavaScript</span>
            <span>SQL</span>
        </div>
    </div>

    {/* Frontend Development */}
    <div className="skill-card">
        <div className="skill-icon purple">
            &#9638;
        </div>
        <h3>Frontend Development</h3>
        <div className="skill-list">
            <span>React.js</span>
            <span>HTML5</span>
            <span>CSS3</span>
            <span>Axios</span>
            <span>Responsive UI Development</span>
        </div>
    </div>

    {/* Backend Development */}
    <div className="skill-card">
        <div className="skill-icon green">
            &#9881;
        </div>
        <h3>Backend Development</h3>
        <div className="skill-list">
            <span>Spring Boot</span>
            <span>Spring MVC</span>
            <span>RESTful API Development</span>
            <span>JDBC</span>
            <span>Maven</span>
            <span>Gradle</span>
        </div>
    </div>

    {/* Database & ORM */}
    <div className="skill-card">
        <div className="skill-icon orange">
            &#9729;
        </div>
        <h3>Database & ORM</h3>
        <div className="skill-list">
            <span>MySQL</span>
            <span>PostgreSQL</span>
            <span>Hibernate</span>
            <span>Spring Data JPA</span>
        </div>
    </div>

    {/* Authentication & Security */}
    <div className="skill-card">
        <div className="skill-icon pink">
            &#9733;
        </div>
        <h3>Authentication & Security</h3>
        <div className="skill-list">
            <span>JWT Authentication</span>
            <span>BCrypt Password Hashing</span>
            <span>Role-Based Access Control (RBAC)</span>
            <span>Stateless Authentication</span>
        </div>
    </div>

    {/* Testing & API Tools */}
    <div className="skill-card">
        <div className="skill-icon blue">
            &#10003;
        </div>
        <h3>Testing & API Tools</h3>
        <div className="skill-list">
            <span>Postman</span>
            <span>Mockito</span>
            <span>REST API Testing</span>
            <span>Unit Testing</span>
        </div>
    </div>

    {/* DevOps & Cloud */}
    <div className="skill-card">
        <div className="skill-icon purple">
            &#9729;
        </div>
        <h3>DevOps & Cloud</h3>
        <div className="skill-list">
            <span>Docker</span>
            <span>Docker Compose</span>
            <span>Docker Hub</span>
            <span>AWS EC2</span>
            <span>Ubuntu</span>
            <span>SSH</span>
        </div>
    </div>

    {/* Deployment & Networking */}
    <div className="skill-card">
        <div className="skill-icon green">
            &#8644;
        </div>
        <h3>Deployment & Networking</h3>
        <div className="skill-list">
            <span>Docker-based Deployment</span>
            <span>Environment Configuration</span>
            <span>Reverse Proxy</span>
            <span>Caddy</span>
            <span>DNS</span>
            <span>HTTP/HTTPS</span>
        </div>
    </div>

    {/* Tools & Platforms */}
    <div className="skill-card">
        <div className="skill-icon orange">
            &#9881;
        </div>
        <h3>Tools & Platforms</h3>
        <div className="skill-list">
            <span>Git</span>
            <span>GitHub</span>
            <span>IntelliJ IDEA</span>
            <span>VS Code</span>
            <span>PowerShell</span>
            <span>AWS Console</span>
        </div>
    </div>

</div>


        </section>
    );
}
