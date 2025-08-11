import React, { useState } from 'react'
import styles from '../../styles/Admin.module.css'
import { useLandingSettings } from '../../context/LandingSettingsContext'
import { useToast } from '../../context/ToastContext'

const Pending = () => {
  const { settings, addTask, toggleTask, deleteTask } = useLandingSettings()
  const { notify } = useToast()
  const [newTask, setNewTask] = useState('')

  const submitTask = (e) => {
    e.preventDefault()
    const title = newTask.trim()
    if (!title) return
    addTask(title)
    setNewTask('')
    notify('Pendiente agregado', 'success')
  }

  return (
    <section>
      <h2 style={{ marginBottom: 12 }}>Pendientes</h2>
      <div className={styles.panel}>
        <div className={styles.panelHeader}>Tareas</div>
        <form onSubmit={submitTask} style={{ display:'flex', gap:8, marginBottom:12 }}>
          <input className={styles.field} placeholder="Nueva tarea" value={newTask} onChange={(e)=> setNewTask(e.target.value)} />
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Agregar</button>
        </form>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Hecho</th>
                <th>Tarea</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {settings.tasks.length === 0 ? (
                <tr><td colSpan={3} style={{ textAlign:'center', color:'#9ca3af' }}>Sin pendientes</td></tr>
              ) : settings.tasks.map(t => (
                <tr key={t.id}>
                  <td>
                    <input type="checkbox" checked={t.done} onChange={()=> toggleTask(t.id)} />
                  </td>
                  <td style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</td>
                  <td>
                    <button className={styles.btn} onClick={()=> { deleteTask(t.id); notify('Pendiente eliminado','success') }}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Pending
