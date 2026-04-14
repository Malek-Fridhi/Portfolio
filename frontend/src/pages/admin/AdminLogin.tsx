import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiLock, FiMail, FiEye, FiEyeOff } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const nav = useNavigate()

  const submit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      toast.success('Connecté !')
      nav('/admin/dashboard')
    } catch {
      toast.error('Identifiants incorrects')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#080C10] grid-bg flex items-center justify-center px-4">
      {/* Ambient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-[140px] opacity-10"
           style={{ background: 'radial-gradient(circle, #00F5A0, #00D9FF)' }} />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <span className="font-display font-bold text-2xl">
            <span className="gradient-text">{'<'}</span>
            <span className="text-white">Admin</span>
            <span className="gradient-text">{'/>'}</span>
          </span>
          <p className="text-[#8B949E] text-sm mt-2 font-body">Espace de gestion du portfolio</p>
        </div>

        <form onSubmit={submit}
              className="bg-[#161B22] border border-[#21262D] rounded-2xl p-7 flex flex-col gap-5">
          <div>
            <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Email</label>
            <div className="relative">
              <FiMail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B949E]" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                     placeholder="admin@portfolio.com"
                     className="input-dark pl-9" required />
            </div>
          </div>

          <div>
            <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Mot de passe</label>
            <div className="relative">
              <FiLock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B949E]" />
              <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                     placeholder="••••••••"
                     className="input-dark pl-9 pr-9" required />
              <button type="button" onClick={() => setShowPwd(!showPwd)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B949E] hover:text-white">
                {showPwd ? <FiEyeOff size={15} /> : <FiEye size={15} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2 mt-1">
            {loading ? (
              <span className="w-4 h-4 border-2 border-[#080C10] border-t-transparent rounded-full animate-spin" />
            ) : 'Se connecter'}
          </button>
        </form>

        <p className="text-center text-xs text-[#8B949E] mt-4">
          Accès réservé à l'administrateur
        </p>
      </div>
    </div>
  )
}
