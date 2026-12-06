
import { useState } from "react";
import { motion } from "framer-motion";

const skillCategories = {
  Analytics: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "Statistics",
    "Exploratory Data Analysis"
  ],
  "SQL & Databases": [
    "SQL",
    "MySQL",
    "BigQuery",
    "MongoDB",
    "Data Modelling",
    "ETL"
  ],
  "BI & Visualization": [
    "Looker Studio",
    "Power BI",
    "Microsoft Excel",
    "Google Sheets",
    "Dashboard Development",
    "Data Storytelling"
  ],
  "Business & Finance": [
    "P&L Analysis",
    "EBITDA & PAT",
    "Financial Modelling",
    "A/B Testing",
    "Scenario Analysis",
    "Business Analytics",
    "Incentive Design"
  ],
  "Development Tools": [
    "FastAPI",
    "React",
    "Git",
    "GitHub",
    "Bitbucket",
    "DBeaver"
  ]
};

function Skills() {
  const [activeCategory, setActiveCategory] = useState("Analytics");

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="skills-heading">
          <p className="section-tag">MY EXPERTISE</p>
          <h2>Skills & Technologies</h2>
          <p>Tools and technologies I use to solve business problems.</p>
        </div>

        <div className="skills-tabs">
          {Object.keys(skillCategories).map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          className="skills-grid"
          key={activeCategory}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {skillCategories[activeCategory].map((skill) => (
            <div className="skill-card" key={skill}>
              <span className="skill-icon">✦</span>
              <span>{skill}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
