import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import './Contact.css'

const contacts = [
  {
    name: 'LinkedIn',
    value: 'ilyaz-umarkulov-9a3272394',
    link: 'https://www.linkedin.com/in/ilyaz-umarkulov-9a3272394/',
    icon: '💼'
  },
  {
    name: 'Telegram',
    value: '@uma1kulov',
    link: 'https://t.me/uma1kulov',
    icon: '✈️'
  },
  {
    name: 'Email',
    value: 'uma1kulovml8@gmail.com',
    link: 'mailto:uma1kulovml8@gmail.com',
    icon: '📧'
  },
  {
    name: 'GitHub',
    value: 'uma1kulovml',
    link: 'https://github.com/uma1kulovml/uma1kulov',
    icon: '💻'
  },
  {
    name: 'Phone',
    value: '+996 509 323259',
    link: 'tel:+996509323259',
    icon: '📱'
  },
  {
    name: 'Location',
    value: 'Jalal-Abad, Arstanbap',
    link: '#',
    icon: '📍'
  }
]

const Contact = () => {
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="container">
        <motion.div
          className="contact-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            КОНТАКТ
          </motion.h2>
          
          <motion.div className="contact-grid" variants={itemVariants}>
            {contacts.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.link}
                target={contact.link.startsWith('http') || contact.link.startsWith('mailto') || contact.link.startsWith('tel') ? '_blank' : undefined}
                rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-card interactive"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="contact-icon">{contact.icon}</div>
                <div className="contact-info">
                  <div className="contact-name">{contact.name}</div>
                  <div className="contact-value">{contact.value}</div>
                </div>
                <div className="contact-arrow">→</div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact


