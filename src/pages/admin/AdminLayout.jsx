import React, { useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import styles from '../../styles/Admin.module.css'
import { logout } from '../../services/authService'
import { HiOutlineHome, HiOutlineUser, HiOutlineCog6Tooth, HiOutlineUsers, HiOutlinePlusCircle, HiMiniArrowLeftOnRectangle, HiBars3, HiOutlineClipboardDocumentCheck } from 'react-icons/hi2'

const AdminLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  const breadcrumb = useMemo(() => {
    const parts = location.pathname.replace(/^\/+|\/+$/g, '').split('/')
    if (parts[0] !== 'admin') return 'Admin'
    if (parts.length === 1) return 'Admin / Inicio'
    const map = { dashboard: 'Inicio', users: 'Lista de usuarios', profile: 'Perfil', settings: 'Configuración', register: 'Registrar usuario', pending: 'Pendientes' }
    const tail = map[parts[1]] || parts[1]
    return `Admin / ${tail}`
  }, [location.pathname])

  const navLinkClass = ({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`

  return (
    <div className={`${styles.adminLayout} ${collapsed ? styles.isCollapsed : ''}`}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <button className={styles.collapseBtn} onClick={() => setCollapsed(v => !v)} aria-label="Colapsar">
            <HiBars3 size={20} />
          </button>
          <h3>Admin</h3>
        </div>
        <nav className={styles.nav}>
          <NavLink end to="/admin" className={navLinkClass}><HiOutlineHome /> <span>Inicio</span></NavLink>
          <NavLink to="/admin/profile" className={navLinkClass}><HiOutlineUser /> <span>Perfil</span></NavLink>
          <NavLink to="/admin/register" className={navLinkClass}><HiOutlinePlusCircle /> <span>Registrar usuario</span></NavLink>
          <NavLink to="/admin/users" className={navLinkClass}><HiOutlineUsers /> <span>Lista de usuarios</span></NavLink>
          <NavLink to="/admin/settings" className={navLinkClass}><HiOutlineCog6Tooth /> <span>Configuración</span></NavLink>
          <NavLink to="/admin/pending" className={navLinkClass}><HiOutlineClipboardDocumentCheck /> <span>Pendientes</span></NavLink>
          <button
            className={`${styles.link} ${styles.btnOutline}`}
            onClick={() => { logout(); navigate('/', { replace: true }) }}
            style={{ textAlign: 'left' }}
          >
            <HiMiniArrowLeftOnRectangle /> <span>Logout</span>
          </button>
        </nav>
      </aside>

      <div className={styles.contentWrap}>
        <div className={styles.topbar}>
          <div className={styles.breadcrumb}>{breadcrumb}</div>
          <div className={styles.topbarActions}>
            <input className={styles.topSearch} placeholder="Buscar..." />
            <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => navigate('/')}>Ir al sitio</button>
            <div className={styles.avatar} aria-label="Cuenta" />
          </div>
        </div>
        <main className={styles.main}>
          <Outlet />
        </main>
        <footer className={styles.footer}>© {new Date().getFullYear()} VAEDCA — Admin</footer>
      </div>
    </div>
  )
}

export default AdminLayout
