import React from 'react'
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import styles from '../styles/Footer.module.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const { theme } = useTheme()

  const socialLinks = [
    { icon: <FaFacebook />, href: '#', label: 'Facebook' },
    { icon: <FaTwitter />, href: '#', label: 'Twitter' },
    { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
    { icon: <FaInstagram />, href: '#', label: 'Instagram' }
  ]

  const quickLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Nosotros', href: '#about' },
    { name: 'Servicios', href: '#features' },
    { name: 'Contacto', href: '#contact' },
    { name: 'Política de Privacidad', href: '#' },
    { name: 'Términos de Servicio', href: '#' }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className={`${styles.footer} ${styles[`footer--${theme}`]}`}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <div className={styles.logo}>
              <h3>VAEDCA</h3>
              <span>Servicios Generales</span>
            </div>
            <p>
              Más de 15 años protegiendo empresas y hogares con soluciones 
              integrales de seguridad, mantenimiento y limpieza profesional.
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={styles.socialLink}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.footerSection}>
            <h4>Enlaces Rápidos</h4>
            <ul className={styles.quickLinks}>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className={styles.footerLink}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Servicios</h4>
            <ul className={styles.servicesList}>
              <li>Seguridad Integral</li>
              <li>Mantenimiento Preventivo</li>
              <li>Limpieza Profesional</li>
              <li>Sistemas de CCTV</li>
              <li>Guardias de Seguridad</li>
              <li>Auditorías de Seguridad</li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4>Contacto</h4>
            <div className={styles.contactInfo}>
              <p>📍 Av. Principal 123, Lima, Perú</p>
              <p>📞 +51 999 888 777</p>
              <p>✉️ info@sanyseg.com.pe</p>
              <p>🕒 Lun-Vie: 8:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className={`${styles.footerBottom} ${styles[`footerBottom--${theme}`]}`}>
          <div className={styles.copyright}>
            <p>&copy; {currentYear} SanYSeg. Todos los derechos reservados.</p>
          </div>
          <div className={styles.footerBottomLinks}>
            <button 
              onClick={() => scrollToSection('hero')}
              className={styles.backToTop}
            >
              Volver arriba ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer