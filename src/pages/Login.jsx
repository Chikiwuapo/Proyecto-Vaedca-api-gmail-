import React, { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { login, isAuthenticated } from '../services/authService'
import { toast } from 'react-hot-toast'
import styles from '../styles/Login.module.css'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'

const Login = () => {
  const navigate = useNavigate()

  if (isAuthenticated()) {
    return <Navigate to="/admin" replace />
  }

  const [showPassword, setShowPassword] = useState(false)
  const initialValues = { email: '', password: '', remember: false }

  const validationSchema = Yup.object({
    email: Yup.string().email('Correo inválido').required('El email es obligatorio'),
    password: Yup.string().min(6, 'Mínimo 6 caracteres').required('La contraseña es obligatoria'),
  })

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await login(values)
      toast.success('Inicio de sesión exitoso')
      // Redirigir al landing page tras iniciar sesión
      navigate('/', { replace: true })
    } catch (err) {
      const message = err?.response?.data?.message || 'No se pudo iniciar sesión'
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="login" className={styles.section}>
      <div className={styles.card}>
        <header className={styles.header}>
          <h2 className={styles.title}>Iniciar sesión</h2>
          <p className={styles.subtitle}>Accede al panel de administración</p>
        </header>

        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ isSubmitting }) => (
            <Form noValidate className={styles.form}>
              {/* Campo Email */}
              <div className={styles.field}>
                <span className={styles.iconLeft} aria-hidden>
                  <FiMail />
                </span>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  placeholder=" "
                  className={styles.input}
                  autoComplete="email"
                  aria-describedby="email-error"
                />
                <label htmlFor="email" className={styles.label}>Correo electrónico</label>
                <div id="email-error" className={styles.errorMsg}>
                  <ErrorMessage name="email" />
                </div>
              </div>

              {/* Campo Password */}
              <div className={styles.field}>
                <span className={styles.iconLeft} aria-hidden>
                  <FiLock />
                </span>
                <Field
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder=" "
                  className={styles.input}
                  autoComplete="current-password"
                  aria-describedby="password-error"
                />
                <label htmlFor="password" className={styles.label}>Contraseña</label>
                <button
                  type="button"
                  className={styles.iconRightBtn}
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
                <div id="password-error" className={styles.errorMsg}>
                  <ErrorMessage name="password" />
                </div>
              </div>

              {/* Acciones secundarias */}
              <div className={styles.actions}>
                <label className={styles.remember}>
                  <Field type="checkbox" name="remember" />
                  Recuérdame
                </label>
                <a href="#" className={styles.forgot}>¿Olvidaste tu contraseña?</a>
              </div>

              <button type="submit" disabled={isSubmitting} className={styles.submit}>
                {isSubmitting ? <span className={styles.loader} aria-label="Cargando" /> : 'Ingresar'}
              </button>

              {/* Divider y OAuth opcional (placeholder, sin lógica) */}
              <div className={styles.divider}><span>o continúa con</span></div>
              <div className={styles.oauthRow}>
                <button type="button" className={styles.oauthBtn} aria-label="Continuar con Google">
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden><path fill="#FFC107" d="M43.611,20.083h-1.611V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12 s5.373-12,12-12c3.059,0,5.843,1.158,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24 s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,16.108,18.961,14,24,14c3.059,0,5.843,1.158,7.961,3.039l5.657-5.657 C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.338,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.203l-6.191-5.238C29.211,35.091,26.715,36,24,36 c-5.202,0-9.619-3.317-11.281-7.946l-6.5,5.006C9.515,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083h-1.611V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.092,5.578 c0.001-0.001,0.002-0.001,0.003-0.002l6.191,5.238C36.971,39.265,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
                  Google
                </button>
                <button type="button" className={styles.oauthBtn} aria-label="Continuar con GitHub">
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5,16.5 5,16.5C4.06,15.88 5.07,15.9 5.07,15.9C6.1,15.97 6.63,16.96 6.63,16.96C7.56,18.59 9.06,18.09 9.64,17.82C9.72,17.14 10,16.67 10.31,16.4C7.62,16.13 4.78,15.14 4.78,10.74C4.78,9.5 5.21,8.5 5.94,7.68C5.84,7.41 5.46,6.25 6.04,4.7C6.04,4.7 6.97,4.41 9.5,6.13C10.39,5.89 11.34,5.77 12.29,5.77C13.24,5.77 14.19,5.89 15.08,6.13C17.61,4.41 18.54,4.7 18.54,4.7C19.12,6.25 18.74,7.41 18.64,7.68C19.37,8.5 19.8,9.5 19.8,10.74C19.8,15.15 16.96,16.12 14.27,16.39C14.67,16.73 15,17.4 15,18.5C15,20.1 15,21.3 15,21C15,21.27 15.16,21.59 15.66,21.5C19.63,20.17 22.5,16.42 22.5,12A10,10 0 0,0 12,2Z"/></svg>
                  GitHub
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  )
}

export default Login

