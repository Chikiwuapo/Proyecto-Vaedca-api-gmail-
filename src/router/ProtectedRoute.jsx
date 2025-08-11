import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { getToken } from '../services/authService'
import AdminLayout from '../pages/admin/AdminLayout'

const ProtectedRoute = () => {
  const token = getToken()
  if (!token) {
    return <Navigate to="/login" replace />
  }
  // AdminLayout ya contiene <Outlet /> y renderiza las rutas hijas
  return <AdminLayout />
}

export default ProtectedRoute
