import { motion } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import { SiHtml5, SiCss3, SiJavascript } from 'react-icons/si'

const projectsData = [
  {
    id: 1,
    title: "Apartment Rental Platform",
    description: "A web application for booking and managing apartment rentals. Users can search apartments using filters such as price, rating, and number of rooms, save favorites, and manage their bookings easily.",
    technologies: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
      { name: "JavaScript", icon: SiJavascript }
    ],
    link: "https://lielrobinov.github.io/HomeAssignment3/",
    github: "https://github.com/LielRobinov/HomeAssignment3.git",
    features: [
      "Advanced filtering system",
      "Favorites management",
      "Booking tracking",
      "Responsive design"
    ]
  }
]

export default function Projects() {
  return (
    <section id="projects" className="sectionProjects">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        Projects
      </motion.h2>

      <div className="projects-container">
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
          >
            <div className="project-header">
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                {project.title}
              </motion.h3>
            </div>

            <motion.p
              className="project-description"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {project.description}
            </motion.p>

            <div className="project-features">
              <h4>Key Features</h4>
              <ul>
                {project.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + idx * 0.05, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="project-tech">
              <h4>Technologies</h4>
              <div className="tech-stack">
                {project.technologies.map((tech, techIndex) => {
                  const Icon = tech.icon
                  return (
                    <motion.div
                      key={techIndex}
                      className="tech-item"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5 + techIndex * 0.05, duration: 0.4 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.15 }}
                    >
                      <Icon className="tech-icon" />
                      <span>{tech.name}</span>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            <div className="project-links">
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaExternalLinkAlt /> View Project
              </motion.a>
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn github-btn"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub /> View Code
              </motion.a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
