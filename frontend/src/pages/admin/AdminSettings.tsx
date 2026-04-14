import { useState } from 'react'
import { FiLock, FiSave } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { changePassword } from '../../utils/api'
import { useAuth } from '../../context/AuthContext'

export default function AdminSettings() {
  const { user } = useAuth()
  const [pwdForm, setPwdForm] = useState({ oldPassword: '', newPassword: '', confirm: '' })
  const [loading, setLoading] = useState(false)

  const field = (name: string) => (e: any) => setPwdForm(f => ({ ...f, [name]: e.target.value }))

  const savePwd = async (e: any) => {
    e.preventDefault()
    if (pwdForm.newPassword !== pwdForm.confirm) return toast.error('Les mots de passe ne correspondent pas')
    if (pwdForm.newPassword.length < 6) return toast.error('Mot de passe trop court (min. 6 caractères)')
    setLoading(true)
    try {
      await changePassword(pwdForm.oldPassword, pwdForm.newPassword)
      toast.success('Mot de passe mis à jour !')
      setPwdForm({ oldPassword: '', newPassword: '', confirm: '' })
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Erreur')
    } finally { setLoading(false) }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display font-bold text-2xl text-white">Paramètres</h1>
        <p className="text-[#8B949E] text-sm mt-1">Gestion de votre compte administrateur</p>
      </div>

      {/* Account info */}
      <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-6 mb-5">
        <h2 className="font-display font-bold text-white mb-4">Compte</h2>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
            <span className="font-display font-bold text-primary text-lg">
              {user?.email?.[0]?.toUpperCase() || 'A'}
            </span>
          </div>
          <div>
            <p className="font-medium text-white">{user?.email}</p>
            <p className="text-xs text-primary font-mono">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Change password */}
      <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <FiLock size={16} className="text-primary" />
          <h2 className="font-display font-bold text-white">Changer le mot de passe</h2>
        </div>
        <form onSubmit={savePwd} className="flex flex-col gap-4">
          {[
            { label: 'Mot de passe actuel', name: 'oldPassword' },
            { label: 'Nouveau mot de passe', name: 'newPassword' },
            { label: 'Confirmer le nouveau mot de passe', name: 'confirm' },
          ].map(({ label, name }) => (
            <div key={name}>
              <label className="font-mono text-xs text-[#8B949E] block mb-1.5">{label}</label>
              <input type="password" value={(pwdForm as any)[name]} onChange={field(name)}
                     placeholder="••••••••" className="input-dark" required />
            </div>
          ))}
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 justify-center mt-1">
            {loading
              ? <span className="w-4 h-4 border-2 border-[#080C10] border-t-transparent rounded-full animate-spin" />
              : <><FiSave size={16} /> Mettre à jour</>}
          </button>
        </form>
      </div>
    </div>
  )
}
