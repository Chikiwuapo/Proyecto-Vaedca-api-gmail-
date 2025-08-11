import React, { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import styles from '../../styles/Admin.module.css'
import { getUsers, addUser, updateUser, deleteUser, saveAllToBackup } from '../../services/usersService'

const emptyForm = { firstName: '', lastName: '', email: '', phone: '', age: '', gender: 'other' }

const Users = () => {
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [notice, setNotice] = useState('')
  const location = useLocation()
  const [sortKey, setSortKey] = useState('id')
  const [sortDir, setSortDir] = useState('asc')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        const list = await getUsers()
        setUsers(list)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  // Mostrar aviso al volver de registro
  useEffect(() => {
    if (location.state && location.state.created) {
      setNotice('Usuario creado con éxito')
      // limpiar estado del history
      window.history.replaceState({}, document.title, location.pathname)
      const t = setTimeout(() => setNotice(''), 3000)
      return () => clearTimeout(t)
    }
  }, [location])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return users
    return users.filter(u =>
      [u.firstName, u.lastName, u.email, u.phone].some(v => (v || '').toLowerCase().includes(q))
    )
  }, [users, query])

  const sorted = useMemo(() => {
    const copy = [...filtered]
    copy.sort((a, b) => {
      const av = (a[sortKey] ?? '').toString().toLowerCase()
      const bv = (b[sortKey] ?? '').toString().toLowerCase()
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return copy
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * pageSize
  const pageItems = sorted.slice(start, start + pageSize)

  const handleSort = (key) => {
    setPage(1)
    if (sortKey === key) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  const exportCsv = () => {
    const rows = [['ID','Nombre','Apellido','Email','Teléfono','Edad','Género'], ...sorted.map(u => [u.id, u.firstName, u.lastName, u.email, u.phone, u.age, u.gender])]
    const csv = rows.map(r => r.map(v => `"${(v ?? '').toString().replace(/"/g,'""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'usuarios.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const openNew = () => {
    setEditing(null)
    setForm(emptyForm)
    setModalOpen(true)
  }
  const openEdit = (u) => {
    setEditing(u)
    setForm({
      firstName: u.firstName || '',
      lastName: u.lastName || '',
      email: u.email || '',
      phone: u.phone || '',
      age: u.age || '',
      gender: u.gender || 'other',
    })
    setModalOpen(true)
  }
  const closeModal = () => setModalOpen(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editing) {
        const updated = await updateUser(editing.id, { ...form, age: Number(form.age) || 0 })
        const next = users.map(u => (u.id === editing.id ? { ...u, ...updated } : u))
        setUsers(next)
        saveAllToBackup(next)
      } else {
        const created = await addUser({ ...form, age: Number(form.age) || 0 })
        const next = [created, ...users]
        setUsers(next)
        saveAllToBackup(next)
      }
      setModalOpen(false)
    } catch (e) {
      console.error(e)
      alert('Ocurrió un error al guardar el usuario')
    }
  }

  const onDelete = async (u) => {
    if (!window.confirm(`¿Eliminar a ${u.firstName} ${u.lastName}?`)) return
    try {
      await deleteUser(u.id)
      const next = users.filter(x => x.id !== u.id)
      setUsers(next)
      saveAllToBackup(next)
    } catch (e) {
      console.error(e)
      alert('No se pudo eliminar')
    }
  }

  return (
    <section>
      <h2 style={{ marginBottom: 12 }}>Usuarios</h2>

      <div className={styles.toolbar}>
        <input
          className={styles.input}
          placeholder="Buscar por nombre, email o teléfono"
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ minWidth: 260 }}
        />
        <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={openNew}>Añadir usuario</button>
        <button className={styles.btn} onClick={exportCsv}>Exportar CSV</button>
        <select className={styles.input} value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1) }}>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>

      {notice && (
        <div className={styles.panel} style={{ marginBottom: 12, borderColor: '#16a34a' }}>
          <div style={{ color: '#86efac', fontWeight: 700 }}>{notice}</div>
        </div>
      )}
      {loading ? (
        <div>Cargando...</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: 54 }}>Avatar</th>
                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('id')}>ID {sortKey==='id' ? (sortDir==='asc'?'▲':'▼'):''}</th>
                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('firstName')}>Nombre {sortKey==='firstName' ? (sortDir==='asc'?'▲':'▼'):''}</th>
                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('email')}>Email {sortKey==='email' ? (sortDir==='asc'?'▲':'▼'):''}</th>
                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('phone')}>Teléfono {sortKey==='phone' ? (sortDir==='asc'?'▲':'▼'):''}</th>
                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('age')}>Edad {sortKey==='age' ? (sortDir==='asc'?'▲':'▼'):''}</th>
                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('gender')}>Género {sortKey==='gender' ? (sortDir==='asc'?'▲':'▼'):''}</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map(u => (
                <tr key={u.id}>
                  <td>
                    {u.avatarUrl ? (
                      <img src={u.avatarUrl} alt="avatar" style={{ width:36, height:36, borderRadius:'50%', objectFit:'cover', border:'1px solid var(--border)' }} />
                    ) : (
                      <div style={{ width:36, height:36, borderRadius:'50%', background:'#111827', border:'1px solid var(--border)' }} />
                    )}
                  </td>
                  <td>{u.id}</td>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>{u.age}</td>
                  <td>{u.gender}</td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.btn} onClick={() => openEdit(u)}>Editar</button>
                      <button className={`${styles.btn} ${styles.btnDanger}`} onClick={() => onDelete(u)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Paginación */}
      <div style={{ display:'flex', gap:8, justifyContent:'flex-end', alignItems:'center', marginTop: 10 }}>
        <button className={styles.btn} disabled={currentPage===1} onClick={() => setPage(1)}>«</button>
        <button className={styles.btn} disabled={currentPage===1} onClick={() => setPage(p => Math.max(1, p-1))}>Anterior</button>
        <span style={{ color:'var(--gray-400)' }}>Página {currentPage} de {totalPages}</span>
        <button className={styles.btn} disabled={currentPage===totalPages} onClick={() => setPage(p => Math.min(totalPages, p+1))}>Siguiente</button>
        <button className={styles.btn} disabled={currentPage===totalPages} onClick={() => setPage(totalPages)}>»</button>
      </div>

      {modalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h3 style={{ margin: 0 }}>{editing ? 'Editar usuario' : 'Añadir usuario'}</h3>
              <button className={styles.btn} onClick={closeModal}>Cerrar</button>
            </div>

            <form onSubmit={onSubmit}>
              <div className={styles.formGrid}>
                <div>
                  <label className={styles.label}>Nombre</label>
                  <input className={styles.field} name="firstName" value={form.firstName} onChange={onChange} required />
                </div>
                <div>
                  <label className={styles.label}>Apellido</label>
                  <input className={styles.field} name="lastName" value={form.lastName} onChange={onChange} required />
                </div>
                <div className={styles.full}
                >
                  <label className={styles.label}>Email</label>
                  <input className={styles.field} type="email" name="email" value={form.email} onChange={onChange} required />
                </div>
                <div>
                  <label className={styles.label}>Teléfono</label>
                  <input className={styles.field} name="phone" value={form.phone} onChange={onChange} />
                </div>
                <div>
                  <label className={styles.label}>Edad</label>
                  <input className={styles.field} type="number" name="age" value={form.age} onChange={onChange} />
                </div>
                <div>
                  <label className={styles.label}>Género</label>
                  <select className={styles.field} name="gender" value={form.gender} onChange={onChange}>
                    <option value="male">Masculino</option>
                    <option value="female">Femenino</option>
                    <option value="other">Otro</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
                <button type="button" className={styles.btn} onClick={closeModal}>Cancelar</button>
                <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>{editing ? 'Guardar' : 'Crear'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

export default Users

