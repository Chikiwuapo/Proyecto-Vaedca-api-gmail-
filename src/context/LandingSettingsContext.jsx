import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const KEY = 'landing_settings_v1'

const defaults = {
  heroTitleMain: 'Seguridad Integral para tu',
  heroTitleHighlight: ' Empresa',
  heroSubtitle: 'Protegemos lo que más importa con soluciones de seguridad avanzadas, mantenimiento preventivo y servicios de limpieza profesional. Tu tranquilidad es nuestra prioridad.',
  primaryCta: 'Contáctanos',
  secondaryCta: 'Conoce Nuestros Servicios',
  stats: [
    { number: '500+', label: 'Clientes Satisfechos' },
    { number: '24/7', label: 'Soporte Disponible' },
    { number: '15+', label: 'Años de Experiencia' },
  ],
  // pendientes tasks
  tasks: [],
}

const LandingSettingsContext = createContext({ settings: defaults, update: () => {}, addTask: ()=>{}, toggleTask: ()=>{}, deleteTask: ()=>{} })

export const LandingSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaults)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setSettings({ ...defaults, ...JSON.parse(raw) })
    } catch (e) { /* ignore */ }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch (e) { /* ignore */ }
  }, [settings])

  const update = useCallback((patch) => {
    setSettings((prev) => ({ ...prev, ...patch }))
  }, [])

  const addTask = useCallback((title) => {
    const t = { id: crypto.randomUUID(), title, done: false, createdAt: Date.now() }
    setSettings((prev) => ({ ...prev, tasks: [t, ...prev.tasks] }))
  }, [])

  const toggleTask = useCallback((id) => {
    setSettings((prev) => ({ ...prev, tasks: prev.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) }))
  }, [])

  const deleteTask = useCallback((id) => {
    setSettings((prev) => ({ ...prev, tasks: prev.tasks.filter(t => t.id !== id) }))
  }, [])

  const value = useMemo(() => ({ settings, update, addTask, toggleTask, deleteTask }), [settings, update, addTask, toggleTask, deleteTask])

  return (
    <LandingSettingsContext.Provider value={value}>
      {children}
    </LandingSettingsContext.Provider>
  )
}

export const useLandingSettings = () => useContext(LandingSettingsContext)
