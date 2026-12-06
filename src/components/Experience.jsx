
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Data Analyst",
    company: "Zypp Electric",
    period: "April 2026 – Present",
    type: "Full-time | PPO",
    points: [
      "Own end-to-end 2W and 3W vehicle P&L reporting and analysis.",
      "Built 3W P&L reporting from scratch across 4 cities and approximately 1,000 vehicles.",
      "Automated P&L reporting using BigQuery SQL and Python, reducing turnaround from 2 days to 3–4 hours.",
      "Developed dashboards and business insights to support operational and financial decisions."
    ]
  },
  {
    role: "Data Analyst Intern",
    company: "Zypp Electric",
    period: "August 2025 – March 2026",
    type: "Internship",
    points: [
      "Worked on business analytics, fleet performance and financial reporting.",
      "Contributed to vehicle decommissioning policies and performance-linked incentive analytics.",
      "Developed interactive dashboards and automated recurring reports."
    ]
  }
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <div className="experience-heading">
          <p className="section-tag">MY JOURNEY</p>
          <h2>Work Experience</h2>
          <p>My professional journey and key contributions.</p>
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              className="timeline-item"
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="timeline-dot"></div>

              <div className="experience-card">
                <div className="experience-top">
                  <div>
                    <h3>{exp.role}</h3>
                    <h4>{exp.company}</h4>
                  </div>
                  <span className="experience-period">
                    {exp.period}
                  </span>
                </div>

                <span className="experience-type">{exp.type}</span>

                <ul>
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
