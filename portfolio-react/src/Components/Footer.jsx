import { motion } from "framer-motion";
import { FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      id="footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="footer-container">
        <motion.div
          className="footer-logo"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Liel Robinov</h2>
          <p>Business Administration with concentration in Information Systems Portfolio</p>
        </motion.div>

        <motion.div
          className="footer-contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Get In Touch</h3>
          <motion.a
            href="mailto:liel63312@gmail.com"
            className="contact-link"
            whileHover={{ x: 5 }}
          >
            <FaEnvelope /> liel63312@gmail.com
          </motion.a>
        </motion.div>

        <motion.div
          className="footer-social"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Follow Me</h3>
          <div className="social-links">
            <motion.a
              href="https://www.linkedin.com/in/liel-robinov-6b12472bb"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              title="LinkedIn"
            >
              <FaLinkedin className="icon" />
            </motion.a>
            <motion.a
              href="https://www.instagram.com/liel.robinov/"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              title="Instagram"
            >
              <FaInstagram className="icon" />
            </motion.a>
            <motion.a
              href="mailto:liel63312@gmail.com"
              whileHover={{ scale: 1.2, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              title="Email"
            >
              <FaEnvelope className="icon" />
            </motion.a>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="footer-copy"
        >
          © 2026 Liel Robinov. All rights reserved.
        </motion.p>
      </div>
    </motion.footer>
  );
}
