
import { motion } from "framer-motion";
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <p className="section-tag">GET IN TOUCH</p>
          <h2>Let's Work Together</h2>
          <p>
            Have an opportunity or an interesting project?
            I'd love to hear from you.
          </p>
        </div>

        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>Let's connect!</h3>

          <p>
            I'm open to opportunities in Data Analytics,
            Business Analytics and Financial Analytics.
          </p>

          <a
            href="mailto:avipatna14@gmail.com"
            className="contact-email"
          >
            <FaEnvelope />
            avipatna14@gmail.com
          </a>

          <div className="contact-details">
            <div>
              <FaMapMarkerAlt />
              Gurugram, Haryana, India
            </div>
          </div>

          <div className="contact-socials">
            <a
              href="https://www.linkedin.com/in/avinash-kumar-453a47214/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/avinashkrofficial"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>

          <a
            href="mailto:avipatna14@gmail.com"
            className="contact-button"
          >
            Say Hello <span>↗</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
