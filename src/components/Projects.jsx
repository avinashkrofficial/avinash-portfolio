
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "HomeLens",
    subtitle: "House Price Prediction & Financial Analysis",
    description:
      "Developed a house price prediction model using 10K+ records from Delhi and Bengaluru. Performed data cleaning, feature engineering and EDA, improving model performance by 15–20%.",
    result: "R² Score: 0.82",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib"
    ],
    category: "Machine Learning"
  },
  {
    number: "02",
    title: "Stock Price Prediction System",
    subtitle: "Stock Market Analysis & Forecasting",
    description:
      "Built a stock price prediction system using 5+ years of historical market data. Applied regression techniques to forecast short-term stock price movements.",
    result: "R² Score: 0.75+",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Machine Learning",
      "Data Analysis"
    ],
    category: "Data Science"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <p className="section-tag">MY WORK</p>
          <h2>Featured Projects</h2>
          <p>Some projects where I applied data to solve problems.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="project-number">
                {project.number}
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>
              <h4>{project.subtitle}</h4>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-result">
                {project.result}
              </div>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
