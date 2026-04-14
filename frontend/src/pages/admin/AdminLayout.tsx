import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import {
  FiGrid, FiFolder, FiCode, FiMail, FiUser, FiSettings,
  FiLogOut, FiMenu, FiX, FiExternalLink
} from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const navItems = [
  { to: 'dashboard', icon: FiGrid,    label: 'Dashboard' },
  { to: 'projects',  icon: FiFolder,  label: 'Projets' },
  { to: 'skills',    icon: FiCode,    label: 'Skills' },
  { to: 'messages',  icon: FiMail,    label: 'Messages' },
  { to: 'profile',   icon: FiUser,    label: 'Profil' },
  { to: 'settings',  icon: FiSettings,label: 'Paramètres' },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, logout } = useAuth()
  const nav = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Déconnecté')
    nav('/admin/login')
  }

  const Sidebar = ({ mobile = false }) => (
    <aside className={`${mobile ? 'flex' : 'hidden md:flex'} flex-col h-full w-64 bg-[#0D1117] border-r border-[#21262D]`}>
      {/* Logo */}
      <div className="p-5 border-b border-[#21262D]">
        <span className="font-display font-bold text-lg">
          <span className="gradient-text">{'<'}</span>
          <span className="text-white">Admin</span>
          <span className="gradient-text">{'/>'}</span>
        </span>
        <p className="font-mono text-xs text-[#8B949E] mt-1 truncate">{user?.email}</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={`/admin/${to}`} onClick={() => setSidebarOpen(false)}
                   className={({ isActive }) =>
                     `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-colors ${
                       isActive
                         ? 'bg-primary/10 text-primary border border-primary/20'
                         : 'text-[#8B949E] hover:text-white hover:bg-[#161B22]'
                     }`
                   }>
            <Icon size={16} /> {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-[#21262D] flex flex-col gap-1">
        <a href="/" target="_blank" rel="noreferrer"
           className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#8B949E] hover:text-white hover:bg-[#161B22] transition-colors">
          <FiExternalLink size={16} /> Voir le site
        </a>
        <button onClick={handleLogout}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#8B949E] hover:text-red-400 hover:bg-red-500/10 transition-colors w-full">
          <FiLogOut size={16} /> Déconnexion
        </button>
      </div>
    </aside>
  )

  return (
    <div className="min-h-screen bg-[#080C10] flex">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="w-64 h-full flex flex-col">
            <Sidebar mobile />
          </div>
          <button onClick={() => setSidebarOpen(false)}
                  className="absolute top-4 right-4 text-[#8B949E] hover:text-white bg-[#161B22] p-1.5 rounded-lg">
            <FiX size={18} />
          </button>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center gap-3 px-4 h-14 border-b border-[#21262D] bg-[#0D1117]">
          <button onClick={() => setSidebarOpen(true)} className="text-[#8B949E] hover:text-white">
            <FiMenu size={20} />
          </button>
          <span className="font-display font-bold text-sm gradient-text">Admin Panel</span>
        </div>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
