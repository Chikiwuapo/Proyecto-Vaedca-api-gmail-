import React, { useState, useEffect } from 'react'
import styles from '../styles/Header.module.css'
import { useTheme } from '../context/ThemeContext'
import { FaSun, FaMoon } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { isAuthenticated, logout } from '../services/authService'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, toggleTheme, primaryColor, changePrimaryColor, colorOptions } = useTheme()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className="container">
        <div className={styles.navbar}>
          <div className={styles.logo}>
            <h2>VAEDCA</h2>
            <span>Servicios Generales</span>
          </div>
          <nav className={`${styles.nav} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
            <ul className={styles.navList}>
              <li>
                <button onClick={() => scrollToSection('hero')}>Inicio</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')}>Nosotros</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('features')}>Servicios</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')}>Contacto</button>
              </li>
            </ul>
          </nav>
          {/* Toggle de tema y selector de color */}
          <div className={styles.themeControls}>
            <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Cambiar tema">
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            <div className={styles.colorSelector}>
              {colorOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => changePrimaryColor(opt.value)}
                  style={{
                    background: opt.color,
                    border: primaryColor === opt.value ? '2px solid #000' : '2px solid transparent',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    margin: '0 4px',
                    cursor: 'pointer',
                  }}
                  aria-label={`Color primario ${opt.name}`}
                />
              ))}
            </div>
            {isAuthenticated() ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  className={styles.adminBtn}
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    navigate('/admin')
                  }}
                  aria-label="Ir al panel de administración"
                >
                  Admin
                </button>
                <button
                  className={styles.logoutBtn}
                  onClick={() => {
                    logout()
                    // Tras cerrar sesión, ir al landing sin sesión iniciada
                    navigate('/', { replace: true })
                  }}
                  aria-label="Cerrar sesión"
                  style={{ marginLeft: 4 }}
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <button
                className={styles.logoutBtn}
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  navigate('/login')
                }}
                aria-label="Ir a iniciar sesión"
                style={{ marginLeft: 12 }}
              >
                Iniciar sesión
              </button>
            )}
          </div>
          <button 
            className={`${styles.mobileMenuBtn} ${isMobileMenuOpen ? styles.active : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header