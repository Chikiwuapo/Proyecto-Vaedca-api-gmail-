import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLandingSettings } from '../context/LandingSettingsContext'
import styles from '../styles/Home.module.css'

const Home = () => {
  const { theme } = useTheme()
  const { settings } = useLandingSettings()

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className={`${styles.hero} ${styles[`hero--${theme}`]}`}>
      <div className={styles.heroBackground}>
        <div className={styles.overlay}></div>
      </div>
      
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              {settings.heroTitleMain}
              <span className={styles.highlight}>{settings.heroTitleHighlight}</span>
            </h1>
            <p className={styles.heroSubtitle}>
              {settings.heroSubtitle}
            </p>
            <div className={styles.heroButtons}>
              <button 
                className="btn btn-primary"
                onClick={scrollToContact}
              >
                {settings.primaryCta}
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  const element = document.getElementById('features')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
              >
                {settings.secondaryCta}
              </button>
            </div>
          </div>
          
          <div className={`${styles.heroStats} ${styles[`heroStats--${theme}`]}`}>
            {settings.stats.map((s, idx) => (
              <div className={styles.stat} key={idx}>
                <span className={styles.statNumber}>{s.number}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
