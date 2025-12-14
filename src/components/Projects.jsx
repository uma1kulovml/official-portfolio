import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import './Projects.css'

const projects = [
  {
    title: 'Portfolio Website',
    description: 'Современное портфолио с анимациями и интерактивными элементами',
    tech: ['React', 'Redux', 'TypeScript', 'Tailwind CSS', 'Axios'],
    year: '2024-2025',
    link: 'https://github.com/uma1kulovml/uma1kulov'
  },
  {
    title: 'Eles Pictures',
    description: 'Креативдик кино студиясынын веб-сайты. Визуалдык окуяларды, дизайн жана цифралык тажрыйбаларды адистештирген заманбап креативдик студия. 3D анимация, бренд дизайны, визуалдык эффекттер жана кыймыл графикасы менен иштейт. Сайт HTML, CSS жана JavaScript менен жасалган.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    year: '2024-2025',
    link: 'https://eles-pictures.vercel.app/'
  }
]

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { darkMode } = useTheme()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section ref={ref} className="projects-section">
      <div className="container">
        <motion.div
          className="projects-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            ПРОЕКТЫ
          </motion.h2>
          
          <motion.div className="projects-grid" variants={itemVariants}>
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="project-card interactive"
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="project-header">
                  <div className="project-year">{project.year}</div>
                  <h3 className="project-title">{project.title}</h3>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Посмотреть проект →
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects


