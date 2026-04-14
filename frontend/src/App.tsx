import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// Public pages
import HomePage       from './pages/public/HomePage'
import ProjectsPage   from './pages/public/ProjectsPage'
import ProjectDetail  from './pages/public/ProjectDetail'
import ContactPage    from './pages/public/ContactPage'

// Admin pages
import AdminLogin     from './pages/admin/AdminLogin'
import AdminLayout    from './pages/admin/AdminLayout'
import Dashboard      from './pages/admin/Dashboard'
import AdminProjects  from './pages/admin/AdminProjects'
import AdminSkills    from './pages/admin/AdminSkills'
import AdminMessages  from './pages/admin/AdminMessages'
import AdminProfile   from './pages/admin/AdminProfile'
import AdminSettings  from './pages/admin/AdminSettings'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/"              element={<HomePage />} />
        <Route path="/projects"      element={<ProjectsPage />} />
        <Route path="/projects/:id"  element={<ProjectDetail />} />
        <Route path="/contact"       element={<ContactPage />} />

        {/* Admin */}
        <Route path="/admin/login"   element={<AdminLogin />} />
        <Route path="/admin" element={
          <ProtectedRoute><AdminLayout /></ProtectedRoute>
        }>
          <Route index               element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard"    element={<Dashboard />} />
          <Route path="projects"     element={<AdminProjects />} />
          <Route path="skills"       element={<AdminSkills />} />
          <Route path="messages"     element={<AdminMessages />} />
          <Route path="profile"      element={<AdminProfile />} />
          <Route path="settings"     element={<AdminSettings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
