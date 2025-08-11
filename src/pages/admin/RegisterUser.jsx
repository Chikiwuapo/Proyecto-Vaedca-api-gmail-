import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from '../../styles/Admin.module.css'
import { addUser } from '../../services/usersService'
import { useToast } from '../../context/ToastContext'
import { Formik } from 'formik'
import * as Yup from 'yup'

const initial = { firstName: '', lastName: '', email: '', phone: '', age: '', gender: 'other', avatarUrl: '' }

const RegisterUser = () => {
  const navigate = useNavigate()
  const { notify } = useToast()
  const [avatarUrl, setAvatarUrl] = useState('')

  const schema = Yup.object({
    firstName: Yup.string().trim().required('Requerido'),
    lastName: Yup.string().trim().required('Requerido'),
    email: Yup.string().trim().email('Email inválido').required('Requerido'),
    phone: Yup.string().trim().nullable(),
    age: Yup.number().integer('Debe ser entero').min(0, 'Edad inválida').nullable(),
    gender: Yup.string().oneOf(['male','female','other']).required('Requerido'),
  })

  const onAvatarChange = async (e, setFieldValue) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setAvatarUrl(reader.result)
      setFieldValue('avatarUrl', reader.result)
    }
    reader.readAsDataURL(file)
  }

  return (
    <section>
      <h2 style={{ marginBottom: 12 }}>Registrar usuario</h2>
      <Formik
        initialValues={{ ...initial, avatarUrl }}
        validationSchema={schema}
        enableReinitialize
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await addUser({ ...values, age: Number(values.age) || 0 })
            notify('Usuario creado', 'success')
            navigate('/admin/users')
          } catch (err) {
            console.error(err)
            notify('No se pudo registrar el usuario', 'error')
          } finally {
            setSubmitting(false)
          }
        }}
      >
        {({ values, errors, touched, handleChange, handleSubmit, isSubmitting, setFieldValue }) => (
          <form onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              <div>
                <label className={styles.label}>Avatar</label>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div className={styles.avatarPreview} style={{ backgroundImage: values.avatarUrl ? `url(${values.avatarUrl})` : (avatarUrl ? `url(${avatarUrl})` : 'none') }} />
                  <input className={styles.field} type="file" accept="image/*" onChange={(e) => onAvatarChange(e, setFieldValue)} />
                </div>
              </div>
              <div>
                <label className={styles.label}>Nombre</label>
                <input className={styles.field} name="firstName" value={values.firstName} onChange={handleChange} />
                {touched.firstName && errors.firstName && <div style={{ color:'#ef4444', fontSize: '.85rem' }}>{errors.firstName}</div>}
              </div>
              <div>
                <label className={styles.label}>Apellido</label>
                <input className={styles.field} name="lastName" value={values.lastName} onChange={handleChange} />
                {touched.lastName && errors.lastName && <div style={{ color:'#ef4444', fontSize: '.85rem' }}>{errors.lastName}</div>}
              </div>
              <div className={styles.full}>
                <label className={styles.label}>Email</label>
                <input className={styles.field} type="email" name="email" value={values.email} onChange={handleChange} />
                {touched.email && errors.email && <div style={{ color:'#ef4444', fontSize: '.85rem' }}>{errors.email}</div>}
              </div>
              <div>
                <label className={styles.label}>Teléfono</label>
                <input className={styles.field} name="phone" value={values.phone} onChange={handleChange} />
              </div>
              <div>
                <label className={styles.label}>Edad</label>
                <input className={styles.field} type="number" name="age" value={values.age} onChange={handleChange} />
                {touched.age && errors.age && <div style={{ color:'#ef4444', fontSize: '.85rem' }}>{errors.age}</div>}
              </div>
              <div>
                <label className={styles.label}>Género</label>
                <select className={styles.field} name="gender" value={values.gender} onChange={handleChange}>
                  <option value="male">Masculino</option>
                  <option value="female">Femenino</option>
                  <option value="other">Otro</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
              <button type="button" className={styles.btn} onClick={() => navigate('/admin/users')}>Cancelar</button>
              <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={isSubmitting}>
                {isSubmitting ? 'Guardando...' : 'Crear usuario'}
              </button>
            </div>
          </form>
        )}
      </Formik>
    </section>
  )
}

export default RegisterUser

