import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLanding from '../pages/PublicLanding'
import Login from '../pages/Login'
import ProtectedRoute from './ProtectedRoute'
import Dashboard from '../pages/admin/Dashboard'
import Users from '../pages/admin/Users'
import Profile from '../pages/admin/Profile'
import Settings from '../pages/admin/Settings'
import RegisterUser from '../pages/admin/RegisterUser'
import Pending from '../pages/admin/Pending'

const AppRouter = () => {
  return (
    <Routes>
      {/* Públicas */}
      <Route path="/" element={<PublicLanding />} />
      <Route path="/login" element={<Login />} />

      {/* Protegidas */}
      <Route path="/admin" element={<ProtectedRoute />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="pending" element={<Pending />} />
        <Route path="register" element={<RegisterUser />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRouter

