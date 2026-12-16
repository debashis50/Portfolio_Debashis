import "./Certifications.css";

export default function Certifications() {
  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">

        <h2 className="certifications-title">
          Certifications & Achievements
        </h2>

        <p className="certifications-subtitle">
          Professional certifications and academic achievements
        </p>

        <div className="certifications-grid">

          <div className="certification-card">
            <div className="certification-icon">🏆</div>

            <h3>Dean's List</h3>

            <p>
              Recognized for academic performance at
              American International University-Bangladesh.
            </p>

            <span className="certification-year">
              Fall 2024–25
            </span>
          </div>

          <div className="certification-card">
            <div className="certification-icon">🎖️</div>

            <h3>Dean's Award</h3>

            <p>
              Received academic recognition for outstanding
              performance during the semester.
            </p>

            <span className="certification-year">
              Fall 2024–25
            </span>
          </div>

          <div className="certification-card">
            <div className="certification-icon">📜</div>

            <h3>Professional Certification</h3>

            <p>
              Add your course name, certification provider,
              and the skills you gained here.
            </p>

            <span className="certification-year">
              Add Year
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}