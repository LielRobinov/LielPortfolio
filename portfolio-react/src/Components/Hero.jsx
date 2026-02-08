import {motion} from 'framer-motion'
import MyPhoto from '../assets/Liel55.jpg';

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.img
          src={MyPhoto}
          alt="Photo of Liel"
          className="hero-image"
          drag
          dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
          whileDrag={{ cursor: "grabbing" }}
        />
        <span className="hero-title">
          I'm Liel, Business Administration student <br/> specializing in Information Systems
        </span> 
        <p className="hero-subtitle">Data • Backend • Frontend • UX Thinking</p>
      </motion.div>
    </section>
  )
}
