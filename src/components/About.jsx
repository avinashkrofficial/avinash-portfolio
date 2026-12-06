
import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        <div className="about-heading">
          <p className="section-tag">GET TO KNOW ME</p>
          <h2>About Me</h2>
          <p className="about-subtitle">
            Turning Data into Decisions
          </p>
        </div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3>
              Hi, I'm Avinash Kumar 👋
            </h3>

            <p>
              I'm a Data Analyst with 1+ year of experience in
              business and financial analytics. Currently working
              at Zypp Electric, where I transform complex datasets
              into actionable business insights.
            </p>

            <p>
              My work involves building end-to-end P&L reports,
              automating reporting workflows, analysing EBITDA
              and PAT, and developing interactive dashboards
              using SQL, Python, BigQuery and Looker Studio.
            </p>

            <p>
              I enjoy solving business problems through data,
              identifying operational inefficiencies, and
              developing analytical solutions that support
              strategic decision-making.
            </p>

            <div className="about-highlights">
              <div>
                <h4>01+</h4>
                <span>Years of Experience</span>
              </div>

              <div>
                <h4>SQL</h4>
                <span>Data Analysis</span>
              </div>

              <div>
                <h4>P&L</h4>
                <span>Financial Analytics</span>
              </div>
            </div>
          </motion.div>

          <div className="about-card">
            <h3>What I Do</h3>

            <div className="about-skill">
              <span>📊</span>
              <div>
                <h4>Business Analytics</h4>
                <p>Business performance and KPI analysis</p>
              </div>
            </div>

            <div className="about-skill">
              <span>💰</span>
              <div>
                <h4>Financial Analytics</h4>
                <p>P&L, EBITDA and PAT analysis</p>
              </div>
            </div>

            <div className="about-skill">
              <span>⚙️</span>
              <div>
                <h4>Reporting Automation</h4>
                <p>Automating reports using SQL and Python</p>
              </div>
            </div>

            <div className="about-skill">
              <span>📈</span>
              <div>
                <h4>Dashboard Development</h4>
                <p>Interactive dashboards using Looker Studio</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
