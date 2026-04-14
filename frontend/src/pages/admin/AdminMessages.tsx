import { useEffect, useState } from 'react'
import { FiMail, FiTrash2, FiCheck, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { getMessages, markMessageRead, deleteMessage } from '../../utils/api'

export default function AdminMessages() {
  const [messages, setMessages] = useState<any[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const load = () => getMessages().then(setMessages).catch(() => {})
  useEffect(() => { load() }, [])

  const markRead = async (id: string) => {
    try { await markMessageRead(id); load() } catch { toast.error('Erreur') }
  }

  const remove = async (id: string) => {
    if (!confirm('Supprimer ce message ?')) return
    try { await deleteMessage(id); toast.success('Supprimé'); load() } catch { toast.error('Erreur') }
  }

  const filtered = filter === 'unread' ? messages.filter(m => !m.read) : messages
  const unreadCount = messages.filter(m => !m.read).length

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Messages</h1>
          <p className="text-[#8B949E] text-sm mt-1">
            {messages.length} message(s) · <span className="text-primary">{unreadCount} non lu(s)</span>
          </p>
        </div>
        <div className="flex gap-2">
          {(['all', 'unread'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
                    className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                      filter === f
                        ? 'bg-primary text-[#080C10] font-bold'
                        : 'bg-[#161B22] border border-[#21262D] text-[#8B949E] hover:text-white'
                    }`}>
              {f === 'all' ? 'Tous' : 'Non lus'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-12 text-center">
          <FiMail size={32} className="text-[#21262D] mx-auto mb-3" />
          <p className="text-[#8B949E]">Aucun message</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(msg => (
            <div key={msg._id}
                 className={`bg-[#161B22] border rounded-xl overflow-hidden transition-colors ${
                   msg.read ? 'border-[#21262D]' : 'border-primary/30'
                 }`}>
              {/* Header */}
              <div className="flex items-center gap-3 p-4 cursor-pointer"
                   onClick={() => {
                     setExpanded(expanded === msg._id ? null : msg._id)
                     if (!msg.read) markRead(msg._id)
                   }}>
                <div className="w-9 h-9 rounded-full bg-[#21262D] flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                  {msg.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white text-sm">{msg.name}</span>
                    {!msg.read && <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />}
                  </div>
                  <p className="text-[#8B949E] text-xs truncate">{msg.email} · {msg.subject || 'Sans sujet'}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-[#8B949E] hidden sm:block">
                    {new Date(msg.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                  </span>
                  {expanded === msg._id ? <FiChevronUp size={16} className="text-[#8B949E]" /> : <FiChevronDown size={16} className="text-[#8B949E]" />}
                </div>
              </div>

              {/* Expanded */}
              {expanded === msg._id && (
                <div className="px-4 pb-4 border-t border-[#21262D] pt-4">
                  <p className="text-[#8B949E] text-sm leading-relaxed mb-4">{msg.message}</p>
                  <div className="flex gap-2 justify-end">
                    {!msg.read && (
                      <button onClick={() => markRead(msg._id)}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-primary hover:bg-primary/10 transition-colors border border-primary/20">
                        <FiCheck size={13} /> Marquer lu
                      </button>
                    )}
                    <a href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                       className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-accent hover:bg-accent/10 transition-colors border border-accent/20">
                      <FiMail size={13} /> Répondre
                    </a>
                    <button onClick={() => remove(msg._id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 transition-colors border border-red-500/20">
                      <FiTrash2 size={13} /> Supprimer
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
