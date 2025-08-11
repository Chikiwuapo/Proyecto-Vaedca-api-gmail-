import React from 'react'
import styles from '../../styles/Admin.module.css'
import { useLandingSettings } from '../../context/LandingSettingsContext'

const Settings = () => {
  const { settings, update } = useLandingSettings()

  const onStatChange = (index, key, value) => {
    const stats = settings.stats.map((s, i) => i === index ? { ...s, [key]: value } : s)
    update({ stats })
  }

  const addStat = () => update({ stats: [...settings.stats, { number: '0', label: 'Nuevo' }] })
  const removeStat = (index) => update({ stats: settings.stats.filter((_, i) => i !== index) })

  return (
    <section>
      <h2 style={{ marginBottom: 12 }}>Configuración del Landing</h2>
      {/* Texto del Hero */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>Hero</div>
        <div className={styles.formGrid}>
          <div className={styles.full}>
            <label className={styles.label}>Título principal</label>
            <input className={styles.field} value={settings.heroTitleMain} onChange={(e)=>update({ heroTitleMain: e.target.value })} />
          </div>
          <div>
            <label className={styles.label}>Palabra destacada</label>
            <input className={styles.field} value={settings.heroTitleHighlight} onChange={(e)=>update({ heroTitleHighlight: e.target.value })} />
          </div>
          <div className={styles.full}>
            <label className={styles.label}>Subtítulo</label>
            <textarea className={styles.field} rows={3} value={settings.heroSubtitle} onChange={(e)=>update({ heroSubtitle: e.target.value })} />
          </div>
          <div>
            <label className={styles.label}>CTA primario</label>
            <input className={styles.field} value={settings.primaryCta} onChange={(e)=>update({ primaryCta: e.target.value })} />
          </div>
          <div>
            <label className={styles.label}>CTA secundario</label>
            <input className={styles.field} value={settings.secondaryCta} onChange={(e)=>update({ secondaryCta: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Métricas */}
      <div className={styles.panel} style={{ marginTop: 12 }}>
        <div className={styles.panelHeader}>Métricas del Hero</div>
        <div className={styles.formGrid}>
          {settings.stats.map((s, idx) => (
            <div key={idx}>
              <label className={styles.label}>Número</label>
              <input className={styles.field} value={s.number} onChange={(e)=> onStatChange(idx, 'number', e.target.value)} />
              <label className={styles.label} style={{ marginTop: 8 }}>Etiqueta</label>
              <input className={styles.field} value={s.label} onChange={(e)=> onStatChange(idx, 'label', e.target.value)} />
              <div style={{ display:'flex', justifyContent:'flex-end', marginTop:8 }}>
                <button type="button" className={styles.btn} onClick={()=> removeStat(idx)}>Eliminar</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display:'flex', justifyContent:'flex-end', marginTop:12 }}>
          <button type="button" className={`${styles.btn} ${styles.btnPrimary}`} onClick={addStat}>Añadir métrica</button>
        </div>
      </div>

      {/* (Sección Pendientes movida a /admin/pending) */}
    </section>
  )
}

export default Settings

