import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import './Hero.css'

const Hero = () => {
  const heroRef = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState('/images/hero-image.jpg')
  const { darkMode } = useTheme()

  // Попробуем разные форматы изображения
  useEffect(() => {
    const formats = ['jpg', 'jpeg', 'png', 'webp']
    let currentFormatIndex = 0
    
    const tryNextFormat = () => {
      if (currentFormatIndex < formats.length) {
        const format = formats[currentFormatIndex]
        const testImg = new Image()
        testImg.onload = () => {
          setImageSrc(`/images/hero-image.${format}`)
          setImageError(false)
        }
        testImg.onerror = () => {
          currentFormatIndex++
          tryNextFormat()
        }
        testImg.src = `/images/hero-image.${format}`
      } else {
        setImageError(true)
      }
    }
    
    tryNextFormat()
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20
        setMousePosition({ x, y })
      }
    }

    const hero = heroRef.current
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      if (hero) {
        hero.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [])

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('.about-section')
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section ref={heroRef} className="hero-section">
      <div className="hero-background">
        <div className="gradient-orb orb-1" style={{
          transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`
        }}></div>
        <div className="gradient-orb orb-2" style={{
          transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)`
        }}></div>
      </div>
      
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`
          }}
        >
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="greeting">Привет, я</span>
            <span className="name">UMARKULOV ILYAZ</span>
            <span className="role">Frontend Developer</span>
          </motion.h1>
          
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Создаю современные, быстрые и красивые веб-интерфейсы
            с акцентом на UX и производительность
          </motion.p>
          
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <motion.button
              className="btn-primary interactive"
              onClick={scrollToAbout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Узнать больше
            </motion.button>
            <motion.a
              href="#contact"
              className="btn-secondary interactive"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Связаться
            </motion.a>
          </motion.div>
        </motion.div>
        
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <motion.div
            className="hero-image-container"
            style={{
              transform: `perspective(1000px) rotateY(${mousePosition.x * 0.05}deg) rotateX(${-mousePosition.y * 0.05}deg) translateZ(0)`
            }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {!imageError ? (
              <motion.img
                src={imageSrc}
                alt="Hero"
                className="hero-image"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                onError={() => setImageError(true)}
              />
            ) : null}
            {imageError && (
              <div className="image-placeholder">
              <div className="placeholder-content">
                <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 30C58.2843 30 65 36.7157 65 45C65 53.2843 58.2843 60 50 60C41.7157 60 35 53.2843 35 45C35 36.7157 41.7157 30 50 30Z" fill="url(#gradient1)"/>
                  <path d="M20 75C20 70 25 65 30 65H70C75 65 80 70 80 75V80H20V75Z" fill="url(#gradient1)"/>
                  <defs>
                    <linearGradient id="gradient1" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#667eea"/>
                      <stop offset="100%" stopColor="#764ba2"/>
                    </linearGradient>
                  </defs>
                </svg>
                <p>Добавьте изображение в<br/>public/images/hero-image.jpg<br/>(или .png, .webp)</p>
              </div>
            </div>
            )}
            <div className="image-glow"></div>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, repeat: Infinity, duration: 2 }}
        onClick={scrollToAbout}
      >
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

