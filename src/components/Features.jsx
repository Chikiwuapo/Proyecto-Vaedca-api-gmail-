import React from 'react'
import { 
  FaShieldAlt, 
  FaTools, 
  FaBroom, 
  FaVideo,
  FaUserShield,
  FaClipboardCheck
} from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import styles from '../styles/Features.module.css'

// Importar las imágenes
import servicioPintura from '../assets/images/SERVICIO-PINTURA.png'
import servicioElectricista from '../assets/images/SERVICIO-ELECTRICISTA.png'
import servicioGasfiteria from '../assets/images/SERVICIO-GASFITERIA.png'
import servicioAlbañileria from '../assets/images/SERVICIO-ALBAÑILERIA.png'
import servicioDrywall from '../assets/images/SERVICIO-DRYWALL-EXACTO.png'
import servicioCarpinteria from '../assets/images/SERVICIO-DE-CARPINTERIA.png'

const Features = () => {
  const { theme } = useTheme();
  
  const features = [
    {
      icon: <FaShieldAlt />,
      image: servicioPintura,
      title: 'Servicios de pintura',
      description: 'Especialistas en trabajos de  pintura de interiores, exteriores y en todo tipo de superficies como paredes, techos, metal, fierro, estucado, áreas ensalitradas, altura y más,  finos acabados, lijados, empastados, tratamientos y reparaciones. Trabajamos con todo tipo de pinturas como látex, satinada, epóxica, duco, óleo, alto tránsito, acrílicas y más.',
      color: 'var(--primary-blue)'
    },
    {
      icon: <FaTools />,
      image: servicioElectricista,
      title: 'Servicios de Electricidad',
      description: 'Realizamos todo tipo de instalaciones eléctricas, reparaciones y cambios de piezas como focos, arrancadores, reactores, llaves termomagnéticas, diferenciales, tableros y más. Así como mantenimientos e instalaciones de equipos de aire acondicionado, pozos a tierra, circuitos eléctricos, puntos de red, canaleteados, cableados, protocolos ITSE.',
      color: 'var(--accent-green)'
    },
    {
      icon: <FaBroom />,
      image: servicioGasfiteria,
      title: 'Servicios de Gasfitería',
      description: 'Instalación y reparación de todo tipo de piezas, griferías y accesorios como inodoros urinarios, lavatorios, tanques, tubos, temporizadores, fluxómetros y más. Así como desmontajes, remodelaciones y reinstalaciones. Además de corrección de filtraciones, cambios de tuberías de agua y desagüe y desataros a presión o disolventes en tuberías, desagües y registros.',
      color: 'var(--secondary-blue)'
    },
    {
      icon: <FaVideo />,
      image: servicioAlbañileria,
      title: 'Servicios de Albañilería',
      description: 'Realizamos servicios de obras civiles como fabricación de muros, paredes, pisos, techos, columnas tarrajeos e impermeabilizados, así como la implementación y reparación de grietas, fisuras y rajaduras en techos paredes, drenajes, falsos cielos rasos y canaletas. Además de instalación de baldosas, estructuras metálicas, enchapados de cerámico, porcelanato, fraguado y empedrados.',
      color: 'var(--dark-blue)'
    },
    {
      icon: <FaUserShield />,
      image: servicioDrywall,
      title: 'Drywall y remodelaciones',
      description: 'Trabajamos todo tipo de remodelaciones en interiores con todo tipo de materiales como drywall ST,RH Y RF, fibrocemento, estructuras metálicas, aluminio galvanizado, reforzado de vanos, suministro e instalación de puertas y ventanas de vidrios templado y crudo, laminados y más. Así como instalación y reubicación de canaletas pluviales, puntos de luz, cableado, tuberías y más para la adaptación de nuevos espacios implementados y remodelados.',
      color: 'var(--accent-green)'
    },
    {
      icon: <FaClipboardCheck />,
      image: servicioCarpinteria,
      title: 'Servicios de Carpintería',
      description: 'Realizamos trabajos e instalaciones de todo tipo de muebles como anaqueles, racks, puertas, rejas, cerraduras, módulos, escritorios, cajoneras, armarios, pisos de parquet, laminados y más en materiales de madera, melamina, metal y más. Además, realizamos trabajos a medida y personalizados según el requerimiento del cliente, así como reparaciones mantenimientos y anclaje de todo tipo de mobiliario y piezas.',
      color: 'var(--primary-blue)'
    }
  ]

  return (
    <section id="features" className={`section ${styles.features} ${styles[`features--${theme}`]}`}>
      <div className="container">
        <div className="section-title">
          <h2>Nuestros Servicios</h2>
          <p>
            Ofrecemos soluciones integrales de seguridad, mantenimiento y limpieza 
            para empresas que buscan la excelencia en cada detalle.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div key={index} className={`${styles.featureCard} ${styles[`featureCard--${theme}`]}`}>
              <div className={styles.cardHeader}>
                <div 
                  className={styles.iconContainer}
                  style={{ '--icon-color': feature.color }}
                >
                  {feature.icon}
                </div>
                <div className={styles.imageContainer}>
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    className={styles.serviceImage}
                  />
                </div>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className={styles.cardOverlay}></div>
            </div>
          ))}
        </div>

        <div className={`${styles.featuresCTA} ${styles[`featuresCTA--${theme}`]}`}>
          <h3>¿Necesitas una solución personalizada?</h3>
          <p>Nuestro equipo de expertos está listo para asesorarte</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              const element = document.getElementById('contact')
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
              }
            }}
          >
            Solicitar Cotización
          </button>
        </div>
      </div>
    </section>
  )
}

export default Features
