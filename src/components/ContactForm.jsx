import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'
import styles from '../styles/ContactForm.module.css'

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { theme } = useTheme()

  // Esquema de validación con Yup
  const schema = yup.object({
    nombre: yup
      .string()
      .required('El nombre es requerido')
      .min(2, 'El nombre debe tener al menos 2 caracteres')
      .max(50, 'El nombre no puede exceder 50 caracteres'),
    email: yup
      .string()
      .required('El email es requerido')
      .email('Ingresa un email válido'),
    telefono: yup
      .string()
      .required('El teléfono es requerido')
      .matches(/^[0-9+\-\s()]+$/, 'Ingresa un teléfono válido')
      .min(7, 'El teléfono debe tener al menos 7 dígitos'),
    mensaje: yup
      .string()
      .required('El mensaje es requerido')
      .min(10, 'El mensaje debe tener al menos 10 caracteres')
      .max(500, 'El mensaje no puede exceder 500 caracteres')
  }).required()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    const BASE = import.meta?.env?.VITE_CONTACT_API_BASE || 'http://localhost:8000'
    try {
      const res = await fetch(`${BASE.replace(/\/$/, '')}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: data.nombre,
          email: data.email,
          mensaje: data.mensaje,
          website: data.website || ''
        })
      })
      const json = await res.json().catch(() => ({ success: false }))
      if (!res.ok || !json?.success) throw new Error(json?.error || 'Request failed')
      toast.success('¡Mensaje enviado con éxito! Te contactaremos pronto.')
      reset()
    } catch (error) {
      console.error('Error al enviar:', error)
      toast.error('Error al enviar el mensaje. Intenta nuevamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Teléfono',
      content: '+51 999 888 777',
      link: 'tel:+51999888777'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      content: 'info@sanyseg.com.pe',
      link: 'mailto:info@sanyseg.com.pe'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Dirección',
      content: 'Av. Principal 123, Lima, Perú',
      link: '#'
    }
  ]

  return (
    <section id="contact" className={`section ${styles.contact} ${styles[`contact--${theme}`]}`}>
      <div className="container">
        <div className="section-title">
          <h2>Contáctanos</h2>
          <p>
            ¿Listo para proteger tu empresa? Completa el formulario y nuestro equipo 
            se pondrá en contacto contigo en menos de 24 horas.
          </p>
        </div>

        <div className={styles.contactContent}>
          <div className={`${styles.contactInfo} ${styles[`contactInfo--${theme}`]}`}>
            <h3>Información de Contacto</h3>
            <p>
              Estamos aquí para ayudarte a encontrar la mejor solución de seguridad 
              para tu empresa. No dudes en contactarnos.
            </p>
            
            <div className={styles.contactItems}>
              {contactInfo.map((item, index) => (
                <div key={index} className={`${styles.contactItem} ${styles[`contactItem--${theme}`]}`}>
                  <div className={styles.contactIcon}>
                    {item.icon}
                  </div>
                  <div className={styles.contactDetails}>
                    <h4>{item.title}</h4>
                    <a href={item.link} target="_blank" rel="noopener noreferrer">
                      {item.content}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className={`${styles.businessHours} ${styles[`businessHours--${theme}`]}`}>
              <h4>Horarios de Atención</h4>
              <p>Lunes a Viernes: 8:00 AM - 6:00 PM</p>
              <p>Sábados: 9:00 AM - 1:00 PM</p>
              <p>Emergencias: 24/7</p>
            </div>
          </div>

          <div className={`${styles.contactForm} ${styles[`contactForm--${theme}`]}`}>
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Honeypot anti-spam */}
              <input
                type="text"
                tabIndex="-1"
                autoComplete="off"
                style={{ position:'absolute', left:'-9999px', top:'-9999px' }}
                aria-hidden="true"
                {...register('website')}
              />
              <div className={styles.formGroup}>
                <label htmlFor="nombre">Nombre Completo *</label>
                <input
                  type="text"
                  id="nombre"
                  {...register('nombre')}
                  className={`${errors.nombre ? styles.error : ''} ${styles[`input--${theme}`]}`}
                  placeholder="Ingresa tu nombre completo"
                />
                {errors.nombre && (
                  <span className={styles.errorMessage}>{errors.nombre.message}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  {...register('email')}
                  className={`${errors.email ? styles.error : ''} ${styles[`input--${theme}`]}`}
                  placeholder="tu@email.com"
                />
                {errors.email && (
                  <span className={styles.errorMessage}>{errors.email.message}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="telefono">Teléfono *</label>
                <input
                  type="tel"
                  id="telefono"
                  {...register('telefono')}
                  className={`${errors.telefono ? styles.error : ''} ${styles[`input--${theme}`]}`}
                  placeholder="+51 999 888 777"
                />
                {errors.telefono && (
                  <span className={styles.errorMessage}>{errors.telefono.message}</span>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="mensaje">Mensaje *</label>
                <textarea
                  id="mensaje"
                  rows="5"
                  {...register('mensaje')}
                  className={`${errors.mensaje ? styles.error : ''} ${styles[`textarea--${theme}`]}`}
                  placeholder="Cuéntanos sobre tu proyecto o consulta..."
                />
                {errors.mensaje && (
                  <span className={styles.errorMessage}>{errors.mensaje.message}</span>
                )}
              </div>

              <button 
                type="submit" 
                className={`btn btn-primary ${styles.submitBtn}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
