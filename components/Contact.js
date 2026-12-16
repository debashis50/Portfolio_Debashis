
"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs.sendForm(
      "service_8ebpjts",
      "template_mawnz0p",
      event.target,
      "G4EJTGHaD92h0-f0N"
    )
    .then(() => {
      setStatus("Message sent successfully!");
      event.target.reset();
      setLoading(false);
    })
    .catch((error) => {
      console.log("EmailJS Error:", error);
      setStatus("Message could not be sent. Please try again.");
      setLoading(false);
    });
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <h2 className="contact-title">Contact Me</h2>

        <p className="contact-subtitle">
          Have a project or opportunity in mind?
          Feel free to get in touch.
        </p>

        <div className="contact-content">

          {/* Contact Information */}
          <div className="contact-info">

            <h3>Let's Connect</h3>

            <p>
              I am always interested in discussing new
              opportunities, projects, and collaborations.
            </p>

            {/* Email */}
            <div className="contact-item">
              <span>✉</span>

              <div>
                <h4>Email</h4>
                <a href="mailto:debashiskumardas97@gmail.com">
                  debashiskumardas97@gmail.com
                </a>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="contact-item">

              <span className="linkedin-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.26ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/>
                </svg>
              </span>

              <div>
                <h4>LinkedIn</h4>

                <a
                  href="https://www.linkedin.com/in/debashiskumar-das/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn Profile
                </a>
              </div>

            </div>

            {/* GitHub */}
            <div className="contact-item">

              <span className="github-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z"/>
                </svg>
              </span>

              <div>
                <h4>GitHub</h4>

                <a
                  href="https://github.com/debashis50"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Profile
                </a>
              </div>

            </div>

             {/* Twitter */}
<div className="contact-item">

    <span className="twitter-icon">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.3L1.8 2h6.4l4.43 6.75L18.9 2Zm-1.1 18h1.73L7.27 3.9H5.4L17.8 20Z"/>
        </svg>
    </span>

    <div>
        <h4>Twitter (X)</h4>

        <a
            href="https://x.com/debashis_50953"
            target="_blank"
            rel="noreferrer"
        >
            Twitter Profile
        </a>
    </div>

</div>


          </div>

          {/* Contact Form */}
          <div className="contact-form">

            <h3>Send Me a Message</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>

              <button type="submit" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status && (
                <p className="contact-status">
                  {status}
                </p>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
