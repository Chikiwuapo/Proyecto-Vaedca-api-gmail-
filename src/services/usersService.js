const API_BASE = 'https://dummyjson.com/users'
const STORAGE_KEY = 'admin_users_backup'

// Utilidades de respaldo local
function readBackup() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}
function writeBackup(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {}
}

export async function getUsers() {
  const res = await fetch(`${API_BASE}?limit=100`)
  if (!res.ok) throw new Error('No se pudo obtener usuarios')
  const data = await res.json()
  const apiUsers = (data.users || []).map(u => ({
    id: u.id,
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    phone: u.phone,
    age: u.age,
    gender: u.gender,
  }))
  // Combinar con respaldo local (prioriza cambios locales por id)
  const backup = readBackup()
  const merged = [...apiUsers]
  backup.forEach(bu => {
    const idx = merged.findIndex(u => u.id === bu.id)
    if (idx >= 0) merged[idx] = { ...merged[idx], ...bu }
    else merged.push(bu)
  })
  return merged
}

export async function addUser(payload) {
  const res = await fetch(`${API_BASE}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('No se pudo añadir el usuario')
  const created = await res.json()
  const user = {
    id: created.id,
    firstName: created.firstName || payload.firstName,
    lastName: created.lastName || payload.lastName,
    email: created.email || payload.email,
    phone: created.phone || payload.phone,
    age: created.age ?? payload.age ?? 0,
    gender: created.gender || payload.gender || 'other',
    avatarUrl: created.image || payload.avatarUrl || '',
  }
  const backup = readBackup()
  backup.push(user)
  writeBackup(backup)
  return user
}

export async function updateUser(id, changes) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  })
  if (!res.ok) throw new Error('No se pudo editar el usuario')
  const updated = await res.json()
  const user = {
    id: updated.id ?? id,
    firstName: updated.firstName ?? changes.firstName,
    lastName: updated.lastName ?? changes.lastName,
    email: updated.email ?? changes.email,
    phone: updated.phone ?? changes.phone,
    age: updated.age ?? changes.age,
    gender: updated.gender ?? changes.gender,
    avatarUrl: updated.image ?? changes.avatarUrl,
  }
  const backup = readBackup()
  const idx = backup.findIndex(u => u.id === user.id)
  if (idx >= 0) backup[idx] = { ...backup[idx], ...user }
  else backup.push(user)
  writeBackup(backup)
  return user
}

export async function deleteUser(id) {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('No se pudo eliminar el usuario')
  // API devuelve objeto con isDeleted; actualizamos respaldo local
  const backup = readBackup().filter(u => u.id !== id)
  writeBackup(backup)
  return true
}

export function saveAllToBackup(list) {
  writeBackup(list)
}

export function clearBackup() {
  writeBackup([])
}
