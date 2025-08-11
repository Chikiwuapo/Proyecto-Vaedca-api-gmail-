import React from 'react'
import { 
  FaCheckCircle, 
  FaLightbulb, 
  FaShieldAlt, 
  FaHandshake 
} from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import styles from '../styles/AboutUs.module.css'

// Importar la imagen
import nosotrosImage from '../assets/images/Nostros.png'

const AboutUs = () => {
  const { theme } = useTheme()

  const features = [
    {
      icon: <FaCheckCircle />,
      title: 'Homologados exitosamente por +5 empresas',
      description: 'Contamos con la aprobación y certificación de importantes empresas del sector.'
    },
    {
      icon: <FaLightbulb />,
      title: 'Más de 12 años de experiencia en el mercado',
      description: 'Más de una década brindando servicios de calidad y confianza.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Correcta política de seguridad, salud en el trabajo y medio ambiente',
      description: 'Cumplimos con todos los estándares de seguridad y protección ambiental.'
    },
    {
      icon: <FaHandshake />,
      title: 'Homologación de gestión administrativa',
      description: 'Procesos administrativos certificados y transparentes.'
    }
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="about" className={`section ${styles.about} ${styles[`about--${theme}`]}`}>
      <div className={styles.aboutBackground}>
        <div className={styles.curve1}></div>
        <div className={styles.curve2}></div>
      </div>
      
      <div className="container">
        <div className={styles.aboutContent}>
          <div className={styles.aboutText}>
            <h2 className={styles.aboutTitle}>
              Mano de obra calificada y todo tipo de servicios generales reunidos en una sola empresa
            </h2>
            <p className={styles.aboutDescription}>
              Contamos con los mejores profesionales y técnicos especializados y capacitados para brindar el mejor servicio, calidad y garantía, además de contar con toda la información y requisitos de ley para brindar seguridad y protección.
            </p>
            <button 
              className={`btn btn-primary ${styles.contactBtn}`}
              onClick={scrollToContact}
            >
              CONTÁCTANOS
            </button>
          </div>
          
          <div className={styles.aboutImage}>
            <img 
              src={nosotrosImage} 
              alt="Equipo de trabajo profesional"
              className={styles.teamImage}
            />
          </div>
        </div>

        <div className={styles.featuresSection}>
          <h3 className={styles.featuresTitle}>
            Calidad y garantía gracias a nuestra experiencia
          </h3>
          
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={`${styles.featureCard} ${styles[`featureCard--${theme}`]}`}>
                <div className={styles.featureIcon}>
                  {feature.icon}
                </div>
                <h4 className={styles.featureTitle}>{feature.title}</h4>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs


