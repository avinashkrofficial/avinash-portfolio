
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowRight,
  FaDownload
} from "react-icons/fa";

import profileImage from "../assets/profile.webp";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* Hero Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-status">
            <span className="status-dot"></span>
            Data Analyst | Business Analytics
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1>
            Avinash <span>Kumar</span>
          </h1>

          <h2>
            Turning Data Into
            <span> Business Decisions.</span>
          </h2>

          <p className="hero-description">
            Data Analyst with 1+ year of experience in business
            and financial analytics. I work with SQL, Python,
            BigQuery and Looker Studio to transform complex
            data into actionable insights and measurable
            business impact.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work <FaArrowRight />
            </a>

            <a
              href="/Avinash_Kumar_Resume.pdf"
              download="Avinash_Kumar_Resume.pdf"
              className="hero-secondary-btn"
            >
              Download Resume <FaDownload />
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/avinashkrofficial"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="mailto:avipatna14@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

            <a
              href="https://www.linkedin.com/in/avinash-kumar-453a47214/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        {/* Hero Profile and Floating Cards */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-glow"></div>

          <div className="hero-profile">
            <img
              src={profileImage}
              alt="Avinash Kumar - Data Analyst"
              className="hero-profile-image"
            />
          </div>

          {/* Data Analytics Card */}
          <motion.div
            className="floating-card card-one"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <span>📊</span>
            <div>
              <strong>Data Analytics</strong>
              <small>Insights & Strategy</small>
            </div>
          </motion.div>

          {/* SQL + Python Card */}
          <motion.div
            className="floating-card card-two"
            animate={{ y: [0, 14, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            <span>💻</span>
            <div>
              <strong>SQL + Python</strong>
              <small>Analytics & Automation</small>
            </div>
          </motion.div>

          {/* Business Impact Card */}
          <motion.div
            className="floating-card card-three"
            animate={{ x: [0, -10, 0],y: [0, -10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            <span>📈</span>
            <div>
              <strong>Business Impact</strong>
              <small>P&L & Financial Analysis</small>
            </div>
          </motion.div>

        </motion.div>
      </div>

      <a href="#about" className="scroll-indicator">
        Scroll to explore ↓
      </a>
    </section>
  );
}

export default Hero;
