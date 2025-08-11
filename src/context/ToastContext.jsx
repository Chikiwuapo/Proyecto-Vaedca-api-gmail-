import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ToastContext = createContext({ notify: () => {} })

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const notify = useCallback((message, type = 'success', duration = 3000) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((prev) => [...prev, { id, message, type }])
    if (duration > 0) {
      setTimeout(() => remove(id), duration)
    }
  }, [remove])

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div style={{ position: 'fixed', right: 16, top: 16, display: 'grid', gap: 8, zIndex: 100 }}>
        {toasts.map((t) => (
          <div key={t.id} style={{
            background: t.type === 'error' ? '#7f1d1d' : '#065f46',
            border: '1px solid rgba(255,255,255,.1)',
            color: '#fff', padding: '10px 12px', borderRadius: 10,
            boxShadow: '0 10px 30px rgba(0,0,0,.3)', minWidth: 240,
          }}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
