import { useEffect, useState } from 'react'
import { FiSave } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { getProfile, updateProfile } from '../../utils/api'

export default function AdminProfile() {
  const [form, setForm] = useState<any>({
    name: '', title: '', bio: '', location: '', email: '', phone: '',
    avatarUrl: '', cvUrl: '', github: '', linkedin: '', twitter: '', website: '',
    yearsOfExperience: 0,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getProfile().then(p => setForm(p || {})).catch(() => {})
  }, [])

  const field = (name: string) => (e: any) => setForm((f: any) => ({ ...f, [name]: e.target.value }))

  const save = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    try {
      await updateProfile(form)
      toast.success('Profil mis à jour !')
    } catch { toast.error('Erreur') }
    finally { setLoading(false) }
  }

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-6 mb-5">
      <h2 className="font-display font-bold text-white mb-5 pb-3 border-b border-[#21262D]">{title}</h2>
      {children}
    </div>
  )

  const Field = ({ label, name, type = 'text', placeholder = '' }: any) => (
    <div>
      <label className="font-mono text-xs text-[#8B949E] block mb-1.5">{label}</label>
      <input type={type} value={form[name] || ''} onChange={field(name)} placeholder={placeholder} className="input-dark" />
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Profil</h1>
          <p className="text-[#8B949E] text-sm mt-1">Informations affichées sur le portfolio</p>
        </div>
      </div>

      <form onSubmit={save}>
        <Section title="Informations principales">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Nom complet" name="name" placeholder="Jean Dupont" />
            <Field label="Titre / Poste" name="title" placeholder="Ingénieur Full Stack" />
          </div>
          <div className="mt-4">
            <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Bio</label>
            <textarea value={form.bio || ''} onChange={field('bio')} rows={4} placeholder="Votre présentation..."
                      className="input-dark resize-none" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            <Field label="Localisation" name="location" placeholder="Paris, France" />
            <Field label="Email" name="email" type="email" placeholder="jean@example.com" />
            <Field label="Téléphone" name="phone" placeholder="+33 6 00 00 00 00" />
          </div>
        </Section>

        <Section title="Médias">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="URL Avatar / Photo" name="avatarUrl" placeholder="https://..." />
            <Field label="URL CV (téléchargeable)" name="cvUrl" placeholder="https://..." />
          </div>
        </Section>

        <Section title="Réseaux sociaux">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="GitHub" name="github" placeholder="https://github.com/..." />
            <Field label="LinkedIn" name="linkedin" placeholder="https://linkedin.com/in/..." />
            <Field label="Twitter / X" name="twitter" placeholder="https://x.com/..." />
            <Field label="Site web" name="website" placeholder="https://..." />
          </div>
        </Section>

        <Section title="Statistiques">
          <div className="w-40">
            <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Années d'expérience</label>
            <input type="number" min={0} value={form.yearsOfExperience || 0} onChange={field('yearsOfExperience')}
                   className="input-dark" />
          </div>
        </Section>

        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 w-full justify-center py-3">
          {loading ? (
            <span className="w-4 h-4 border-2 border-[#080C10] border-t-transparent rounded-full animate-spin" />
          ) : <><FiSave size={16} /> Enregistrer le profil</>}
        </button>
      </form>
    </div>
  )
}
