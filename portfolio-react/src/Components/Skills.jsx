import { motion } from "framer-motion"
import { FaGithub, FaReact, FaPython , FaFileExcel, FaDatabase } from "react-icons/fa"
import { SiDotnet , SiHtml5, SiCss3, SiJavascript  } from "react-icons/si"

const skillsData = [
  {
    category: "Languages & Frameworks",
    skills: [
      { name: "C#", icon: SiDotnet  },
      { name: "Python", icon: FaPython },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
      { name: "JavaScript", icon: SiJavascript },
      { name: "SQL", icon: FaDatabase },
      { name: "React.js", icon: FaReact },
      { name: "React Native", icon: FaReact },
      { name: "ASP.NET", icon: SiDotnet }
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: "GitHub", icon: FaGithub },
      { name: "Excel", icon: FaFileExcel  }
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="sectionSkills">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        Skills
      </motion.h2>

      <div className="skills-container">
        {skillsData.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            className="skill-category"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: catIndex * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="category-title">{category.category}</h3>
            <div className="skills">
              {category.skills.map((skill, skillIndex) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    key={skillIndex}
                    className="skill-item"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: catIndex * 0.1 + skillIndex * 0.03,
                      duration: 0.4
                    }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -5 }}
                  >
                    {Icon && <Icon className="skill-icon" />}
                    <span className="skill-name">{skill.name}</span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
