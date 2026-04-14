import { useEffect, useState } from 'react'
import { FiFolder, FiCode, FiMail, FiTrendingUp } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { getProjects, getSkills, getMessages } from '../../utils/api'

export default function Dashboard() {
  const [stats, setStats] = useState({ projects: 0, skills: 0, messages: 0, unread: 0 })
  const [recentMessages, setRecentMessages] = useState<any[]>([])

  useEffect(() => {
    Promise.all([getProjects(), getSkills(), getMessages()]).then(([pr, sk, msgs]) => {
      setStats({
        projects: pr.length,
        skills: sk.length,
        messages: msgs.length,
        unread: msgs.filter((m: any) => !m.read).length
      })
      setRecentMessages(msgs.slice(0, 5))
    }).catch(() => {})
  }, [])

  const cards = [
    { icon: FiFolder,    label: 'Projets',    value: stats.projects, to: 'projects', color: '#00F5A0' },
    { icon: FiCode,      label: 'Skills',     value: stats.skills,   to: 'skills',   color: '#00D9FF' },
    { icon: FiMail,      label: 'Messages',   value: stats.messages, to: 'messages', color: '#FFB547' },
    { icon: FiTrendingUp,label: 'Non lus',    value: stats.unread,   to: 'messages', color: '#FF6B6B' },
  ]

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display font-bold text-2xl text-white">Dashboard</h1>
        <p className="text-[#8B949E] text-sm mt-1">Vue d'ensemble de votre portfolio</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map(({ icon: Icon, label, value, to, color }) => (
          <Link key={label} to={`/admin/${to}`}
                className="bg-[#161B22] border border-[#21262D] rounded-xl p-5 card-hover">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-lg" style={{ background: `${color}15` }}>
                <Icon size={18} style={{ color }} />
              </div>
              <span className="font-mono text-2xl font-bold text-white">{value}</span>
            </div>
            <p className="font-body text-sm text-[#8B949E]">{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent messages */}
      <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-white">Messages récents</h2>
          <Link to="/admin/messages" className="text-primary text-xs font-mono hover:underline">
            Voir tous →
          </Link>
        </div>
        {recentMessages.length === 0 ? (
          <p className="text-[#8B949E] text-sm text-center py-6">Aucun message reçu</p>
        ) : (
          <div className="flex flex-col gap-3">
            {recentMessages.map((msg: any) => (
              <div key={msg._id}
                   className={`flex items-start gap-3 p-3 rounded-lg border ${msg.read ? 'border-[#21262D] opacity-60' : 'border-primary/20 bg-primary/5'}`}>
                <div className="w-8 h-8 rounded-full bg-[#21262D] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  {msg.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-white">{msg.name}</span>
                    {!msg.read && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    <span className="text-xs text-[#8B949E] ml-auto">
                      {new Date(msg.createdAt).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <p className="text-xs text-[#8B949E] truncate mt-0.5">{msg.subject || msg.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
