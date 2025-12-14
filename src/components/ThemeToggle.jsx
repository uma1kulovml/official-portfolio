import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import './ThemeToggle.css'

const ThemeToggle = () => {
  const { seasonTheme, darkMode, animationsEnabled, toggleSeasonTheme, toggleDarkMode } = useTheme()
  const [showTooltip, setShowTooltip] = useState(false)

  const SeasonIcon = ({ theme }) => {
    const icons = {
      none: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      ),
      winter: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M6 6l6-4 6 4M6 18l6 4 6-4M6 12h12"></path>
        </svg>
      ),
      autumn: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"></path>
          <path d="M12 6v6l4 2"></path>
        </svg>
      ),
      summer: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4"></circle>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
        </svg>
      )
    }
    return icons[theme] || icons.none
  }

  const seasonNames = {
    none: 'Обычная',
    winter: 'Зима',
    autumn: 'Осень',
    summer: 'Лето'
  }

  return (
    <div className="theme-toggle-container">
      <div className="theme-buttons">
        {/* Season Theme Toggle */}
        <motion.button
          className="theme-button season-button"
          onClick={toggleSeasonTheme}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title={seasonNames[seasonTheme]}
        >
          <span className="theme-icon"><SeasonIcon theme={seasonTheme} /></span>
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                className="tooltip"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                {seasonNames[seasonTheme]}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Dark/Light Mode Toggle */}
        <motion.button
          className="theme-button dark-light-button"
          onClick={toggleDarkMode}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title={darkMode ? 'Светлая тема' : 'Темная тема'}
        >
          <motion.span
            className="theme-icon"
            animate={{ rotate: darkMode ? 0 : 180 }}
            transition={{ duration: 0.3 }}
          >
            {darkMode ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
              </svg>
            )}
          </motion.span>
        </motion.button>
      </div>

      {/* Seasonal Effects */}
      <SeasonalEffects seasonTheme={seasonTheme} animationsEnabled={animationsEnabled} />
    </div>
  )
}

const SeasonalEffects = ({ seasonTheme, animationsEnabled }) => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    if (!animationsEnabled || seasonTheme === 'none') {
      setParticles([])
      return
    }

    let interval
    let cleanup
    let lightningInterval
    let particleIdCounter = 0

    if (seasonTheme === 'winter') {
      // Snow particles
      interval = setInterval(() => {
        setParticles(prev => {
          if (prev.length >= 50) return prev
          const newParticle = {
            id: `snow-${particleIdCounter++}`,
            left: Math.random() * 100,
            duration: 5 + Math.random() * 5,
            delay: Math.random() * 2,
            size: 10 + Math.random() * 10,
            createdAt: Date.now()
          }
          return [...prev, newParticle]
        })
      }, 200)

      // Remove old particles
      cleanup = setInterval(() => {
        setParticles(prev => prev.filter(p => Date.now() - p.createdAt < 10000))
      }, 1000)
    } else if (seasonTheme === 'autumn') {
      // Autumn leaves
      interval = setInterval(() => {
        setParticles(prev => {
          if (prev.length >= 30) return prev
          const newParticle = {
            id: `leaf-${particleIdCounter++}`,
            left: Math.random() * 100,
            duration: 8 + Math.random() * 7,
            delay: Math.random() * 2,
            rotation: Math.random() * 360,
            rotationSpeed: 0.5 + Math.random() * 1.5,
            horizontalDrift: -10 + Math.random() * 20,
            createdAt: Date.now()
          }
          return [...prev, newParticle]
        })
      }, 300)

      cleanup = setInterval(() => {
        setParticles(prev => prev.filter(p => Date.now() - p.createdAt < 15000))
      }, 1000)
    } else if (seasonTheme === 'summer') {
      // Rain particles
      interval = setInterval(() => {
        setParticles(prev => {
          if (prev.length >= 100) return prev
          const newParticle = {
            id: `rain-${particleIdCounter++}`,
            left: Math.random() * 100,
            duration: 0.5 + Math.random() * 0.5,
            delay: Math.random() * 0.5,
            length: 15 + Math.random() * 10,
            createdAt: Date.now()
          }
          return [...prev, newParticle]
        })
      }, 50)

      // Lightning effect
      lightningInterval = setInterval(() => {
        const flash = document.createElement('div')
        flash.className = 'lightning'
        document.body.appendChild(flash)
        setTimeout(() => {
          if (document.body.contains(flash)) {
            document.body.removeChild(flash)
          }
        }, 100)
      }, 3000 + Math.random() * 2000)

      cleanup = setInterval(() => {
        setParticles(prev => prev.filter(p => Date.now() - p.createdAt < 2000))
      }, 500)
    }

    return () => {
      if (interval) clearInterval(interval)
      if (cleanup) clearInterval(cleanup)
      if (lightningInterval) clearInterval(lightningInterval)
    }
  }, [seasonTheme, animationsEnabled])

  if (!animationsEnabled || seasonTheme === 'none') {
    return null
  }

  return (
    <div className="seasonal-effects">
      {seasonTheme === 'winter' && particles.map(particle => (
        <div
          key={particle.id}
          className="snowflake"
          style={{
            left: `${particle.left}%`,
            fontSize: `${particle.size}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`
          }}
        >
          ❄
        </div>
      ))}
      
      {seasonTheme === 'autumn' && particles.map(particle => (
        <div
          key={particle.id}
          className="leaf"
          style={{
            left: `${particle.left}%`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            transform: `rotate(${particle.rotation}deg)`,
            animationName: 'leafFall',
            animationTimingFunction: 'ease-in-out'
          }}
        />
      ))}
      
      {seasonTheme === 'summer' && particles.map(particle => (
        <div
          key={particle.id}
          className="raindrop"
          style={{
            left: `${particle.left}%`,
            height: `${particle.length}px`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}
    </div>
  )
}

export default ThemeToggle

