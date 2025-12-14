import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import './Skills.css'

const skills = [
  { name: 'HTML5', level: 95, icon: '🌐' },
  { name: 'CSS3', level: 90, icon: '🎨' },
  { name: 'JavaScript (ES6+)', level: 88, icon: '⚡' },
  { name: 'TypeScript', level: 85, icon: '📘' },
  { name: 'React', level: 90, icon: '⚛️' },
  { name: 'Redux', level: 80, icon: '🔄' },
  { name: 'Vue', level: 75, icon: '💚' },
  { name: 'Git / GitHub', level: 85, icon: '🔧' },
  { name: 'UI/UX Design', level: 82, icon: '✨' },
  { name: 'Figma', level: 88, icon: '🎭' },
  { name: 'CSS Animations', level: 92, icon: '🌟' },
  { name: 'Tailwind CSS', level: 90, icon: '💨' },
  { name: 'Adobe Photoshop', level: 85, icon: '🖼️' },
  { name: 'Blender', level: 80, icon: '🎬' },
  { name: 'PowerPoint', level: 88, icon: '📊' },
  { name: 'Canva', level: 90, icon: '🎨' },
  { name: 'PicsArt', level: 82, icon: '📸' },
]

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { darkMode } = useTheme()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section ref={ref} className="skills-section">
      <div className="container">
        <motion.div
          className="skills-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            НАВЫКИ
          </motion.h2>
          
          <motion.div className="skills-grid" variants={itemVariants}>
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="skill-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="skill-header">
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-name">{skill.name}</span>
                </div>
                <div className="skill-bar-container">
                  <motion.div
                    className="skill-bar"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                  >
                    <div className="skill-bar-fill"></div>
                  </motion.div>
                  <span className="skill-level">{skill.level}%</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills


