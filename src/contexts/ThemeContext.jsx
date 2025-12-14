import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [seasonTheme, setSeasonTheme] = useState('none')
  const [darkMode, setDarkMode] = useState(true)
  const [animationsEnabled, setAnimationsEnabled] = useState(true)

  useEffect(() => {
    // Apply theme classes to body
    const bodyClasses = [seasonTheme, darkMode ? 'dark' : 'light']
    if (!animationsEnabled) {
      bodyClasses.push('no-animations')
    }
    document.body.className = bodyClasses.join(' ')
  }, [seasonTheme, darkMode, animationsEnabled])

  const toggleSeasonTheme = () => {
    const themes = ['none', 'winter', 'autumn', 'summer']
    const currentIndex = themes.indexOf(seasonTheme)
    const nextIndex = (currentIndex + 1) % themes.length
    setSeasonTheme(themes[nextIndex])
  }

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev)
  }

  const toggleAnimations = () => {
    setAnimationsEnabled(prev => !prev)
  }

  return (
    <ThemeContext.Provider
      value={{
        seasonTheme,
        darkMode,
        animationsEnabled,
        setSeasonTheme,
        toggleSeasonTheme,
        toggleDarkMode,
        toggleAnimations,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

