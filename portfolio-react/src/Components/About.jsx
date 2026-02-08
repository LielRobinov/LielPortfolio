import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          Business Administration student specializing in Information Systems, 
          with strong hands-on experience in full-stack development and a passion for building modern, 
          user-focused web applications. <br /><br />
          Currently working at Sonol Gas+ as a Customer Service & Back‑Office Representative, 
          managing end‑to‑end customer operations, ensuring accurate invoicing, training new employees, 
          and handling operational workflows using internal systems and Excel.
        </motion.p>
      </motion.div>
    </section>
  )
}
