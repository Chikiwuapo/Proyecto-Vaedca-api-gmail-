import React, { useEffect, useState } from 'react'
import styles from '../../styles/Admin.module.css'
import { Formik } from 'formik'
import * as Yup from 'yup'
import { useToast } from '../../context/ToastContext'
import { getCompany, saveCompany } from '../../services/companyService'

const schema = Yup.object({
  name: Yup.string().trim().required('Requerido'),
  tagline: Yup.string().trim().required('Requerido'),
  mission: Yup.string().trim().required('Requerido'),
  vision: Yup.string().trim().required('Requerido'),
  values: Yup.string().trim().required('Requerido'),
  website: Yup.string().url('URL inválida').required('Requerido'),
  email: Yup.string().email('Email inválido').required('Requerido'),
  phone: Yup.string().trim().required('Requerido'),
  address: Yup.string().trim().required('Requerido'),
  employees: Yup.number().integer('Debe ser entero').min(0).required('Requerido'),
  projects: Yup.number().integer('Debe ser entero').min(0).required('Requerido'),
  growth: Yup.number().min(-100).max(100).required('Requerido'),
  logoUrl: Yup.string().nullable(),
  coverUrl: Yup.string().nullable(),
})

const Profile = () => {
  const { notify } = useToast()
  const [initial, setInitial] = useState(getCompany())

  useEffect(() => {
    setInitial(getCompany())
  }, [])

  const onImageChange = (e, setFieldValue, key) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setFieldValue(key, reader.result)
    reader.readAsDataURL(file)
  }

  return (
    <section>
      {/* Hero motivacional */}
      <div className={styles.hero} style={{ backgroundImage: initial.coverUrl ? `url(${initial.coverUrl})` : 'none' }}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <div className={styles.heroLogo} style={{ backgroundImage: initial.logoUrl ? `url(${initial.logoUrl})` : 'none' }} />
          <div className={styles.heroText}>
            <h2>{initial.name || 'Tu Empresa'}</h2>
            <p>{initial.tagline || 'Impulsando resultados con innovación'}</p>
          </div>
        </div>
      </div>

      {/* KPIs empresa */}
      <div className={styles.kpis}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>Colaboradores</div>
          <div className={styles.kpiValue}>{initial.employees ?? 0}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>Proyectos</div>
          <div className={styles.kpiValue}>{initial.projects ?? 0}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>Crecimiento YoY</div>
          <div className={styles.kpiValue}>{(initial.growth ?? 0)}%</div>
        </div>
      </div>

      {/* Formulario de perfil de empresa */}
      <Formik
        initialValues={initial}
        enableReinitialize
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
          try {
            const saved = saveCompany(values)
            setInitial(saved)
            notify('Perfil de empresa guardado', 'success')
          } catch (e) {
            console.error(e)
            notify('No se pudo guardar el perfil', 'error')
          } finally {
            setSubmitting(false)
          }
        }}
      >
        {({ values, errors, touched, handleChange, handleSubmit, isSubmitting, setFieldValue }) => (
          <form onSubmit={handleSubmit}>
            <div className={styles.formGrid}>
              <div className={styles.full}>
                <label className={styles.label}>Nombre de la empresa</label>
                <input className={styles.field} name="name" value={values.name} onChange={handleChange} />
                {touched.name && errors.name && <div className={styles.error}>{errors.name}</div>}
              </div>
              <div className={styles.full}>
                <label className={styles.label}>Lema / Tagline</label>
                <input className={styles.field} name="tagline" value={values.tagline} onChange={handleChange} />
                {touched.tagline && errors.tagline && <div className={styles.error}>{errors.tagline}</div>}
              </div>
              <div className={styles.full}>
                <label className={styles.label}>Misión</label>
                <textarea className={styles.field} name="mission" value={values.mission} onChange={handleChange} rows={3} />
                {touched.mission && errors.mission && <div className={styles.error}>{errors.mission}</div>}
              </div>
              <div className={styles.full}>
                <label className={styles.label}>Visión</label>
                <textarea className={styles.field} name="vision" value={values.vision} onChange={handleChange} rows={3} />
                {touched.vision && errors.vision && <div className={styles.error}>{errors.vision}</div>}
              </div>
              <div className={styles.full}>
                <label className={styles.label}>Valores</label>
                <textarea className={styles.field} name="values" value={values.values} onChange={handleChange} rows={2} />
                {touched.values && errors.values && <div className={styles.error}>{errors.values}</div>}
              </div>

              <div>
                <label className={styles.label}>Sitio web</label>
                <input className={styles.field} name="website" value={values.website} onChange={handleChange} />
                {touched.website && errors.website && <div className={styles.error}>{errors.website}</div>}
              </div>
              <div>
                <label className={styles.label}>Email</label>
                <input className={styles.field} name="email" value={values.email} onChange={handleChange} />
                {touched.email && errors.email && <div className={styles.error}>{errors.email}</div>}
              </div>
              <div>
                <label className={styles.label}>Teléfono</label>
                <input className={styles.field} name="phone" value={values.phone} onChange={handleChange} />
                {touched.phone && errors.phone && <div className={styles.error}>{errors.phone}</div>}
              </div>
              <div>
                <label className={styles.label}>Dirección</label>
                <input className={styles.field} name="address" value={values.address} onChange={handleChange} />
                {touched.address && errors.address && <div className={styles.error}>{errors.address}</div>}
              </div>

              <div>
                <label className={styles.label}>Colaboradores</label>
                <input className={styles.field} type="number" name="employees" value={values.employees} onChange={handleChange} />
                {touched.employees && errors.employees && <div className={styles.error}>{errors.employees}</div>}
              </div>
              <div>
                <label className={styles.label}>Proyectos</label>
                <input className={styles.field} type="number" name="projects" value={values.projects} onChange={handleChange} />
                {touched.projects && errors.projects && <div className={styles.error}>{errors.projects}</div>}
              </div>
              <div>
                <label className={styles.label}>Crecimiento YoY (%)</label>
                <input className={styles.field} type="number" name="growth" value={values.growth} onChange={handleChange} />
                {touched.growth && errors.growth && <div className={styles.error}>{errors.growth}</div>}
              </div>

              <div className={styles.full}>
                <label className={styles.label}>Logo</label>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div className={styles.avatarPreview} style={{ backgroundImage: values.logoUrl ? `url(${values.logoUrl})` : 'none' }} />
                  <input className={styles.field} type="file" accept="image/*" onChange={(e)=> onImageChange(e, setFieldValue, 'logoUrl')} />
                </div>
              </div>
              <div className={styles.full}>
                <label className={styles.label}>Portada</label>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div className={styles.coverPreview} style={{ backgroundImage: values.coverUrl ? `url(${values.coverUrl})` : 'none' }} />
                  <input className={styles.field} type="file" accept="image/*" onChange={(e)=> onImageChange(e, setFieldValue, 'coverUrl')} />
                </div>
              </div>
            </div>
            <div style={{ display:'flex', justifyContent:'flex-end', gap:8, marginTop:12 }}>
              <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`} disabled={isSubmitting}>
                {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </div>
          </form>
        )}
      </Formik>
    </section>
  )
}

export default Profile

