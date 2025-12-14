import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import './About.css'

const About = () => {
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

  const stats = [
    { number: '1', label: 'Год опыта' },
    { number: '10+', label: 'Проектов' },
    { number: '100%', label: 'Довольных клиентов' }
  ]

  return (
    <section ref={ref} className="about-section">
      <div className="container">
        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            ОБО МНЕ
          </motion.h2>
          
          <motion.div className="about-grid" variants={itemVariants}>
            <div className="about-text">
              <motion.p className="about-description" variants={itemVariants}>
                Я Frontend Developer с опытом создания современных веб-приложений. 
                Специализируюсь на разработке интерактивных пользовательских интерфейсов 
                с использованием React, TypeScript и современных инструментов разработки.
              </motion.p>
              
              <motion.div className="about-stats" variants={itemVariants}>
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="stat-item"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            
            <div className="about-info">
              <motion.div className="info-card" variants={itemVariants}>
                <h3 className="info-title">ОБРАЗОВАНИЕ</h3>
                <div className="info-item">
                  <div className="info-year">2016-2025</div>
                  <div className="info-details">
                    <div className="info-name">A.Tagaev #18 school</div>
                    <div className="info-type">School</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-year">2025-2026</div>
                  <div className="info-details">
                    <div className="info-name">OKURMEN IT</div>
                    <div className="info-type">Okurmen, Kyrgyzstan</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
