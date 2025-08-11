import React, { useMemo } from 'react'
import styles from '../../styles/Admin.module.css'

const Dashboard = () => {
  const stats = useMemo(() => ({
    users: 1280,
    active: 942,
    newThisWeek: 56,
    churn: 2.1,
  }), [])

  const chartData = useMemo(() => [12, 18, 9, 22, 15, 28, 19], [])
  const max = Math.max(...chartData, 1)
  const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

  const recent = useMemo(() => ([
    { id: 1, name: 'María López', action: 'Registró una cuenta', when: 'hace 2h' },
    { id: 2, name: 'Juan Pérez', action: 'Actualizó su perfil', when: 'hace 4h' },
    { id: 3, name: 'Ana Torres', action: 'Eliminó una sesión', when: 'hace 5h' },
    { id: 4, name: 'Pedro Díaz', action: 'Cambió la contraseña', when: 'ayer' },
  ]), [])

  return (
    <section>
      <div className={styles.cards}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>Usuarios totales</div>
          <div className={styles.kpiValue}>{stats.users.toLocaleString()}</div>
          <div className={styles.kpiTrend}>+3.4% vs. semana pasada</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>Usuarios activos</div>
          <div className={styles.kpiValue}>{stats.active.toLocaleString()}</div>
          <div className={styles.kpiTrend}>+1.2% hoy</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>Nuevos (7d)</div>
          <div className={styles.kpiValue}>{stats.newThisWeek}</div>
          <div className={styles.kpiTrend}>Estable</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiTitle}>Churn</div>
          <div className={styles.kpiValue}>{stats.churn}%</div>
          <div className={styles.kpiTrend}>-0.3% vs. 7d</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <div className={styles.chart}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Actividad semanal</div>
          <div className={styles.bars}>
            {chartData.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className={styles.bar} style={{ height: `${(v / max) * 100}%` }} />
                <div className={styles.barLabel}>{days[i]}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.panel}>
          <div className={styles.panelTitle}>Actividad reciente</div>
          <div className={styles.list}>
            {recent.map(item => (
              <div key={item.id} className={styles.listItem}>
                <div>
                  <div style={{ fontWeight: 700 }}>{item.name}</div>
                  <div style={{ color: 'var(--gray-400)', fontSize: '.9rem' }}>{item.action}</div>
                </div>
                <div style={{ color: 'var(--gray-400)' }}>{item.when}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard

