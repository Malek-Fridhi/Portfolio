import { useEffect, useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { getSkills, createSkill, updateSkill, deleteSkill } from '../../utils/api'

const empty = { name: '', category: 'Frontend', level: 80, icon: '', order: 0 }
const CATEGORIES = ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Autres']

export default function AdminSkills() {
  const [skills, setSkills] = useState<any[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState<any>(empty)
  const [loading, setLoading] = useState(false)

  const load = () => getSkills().then(setSkills).catch(() => {})
  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(empty); setModal(true) }
  const openEdit = (s: any) => { setEditing(s); setForm(s); setModal(true) }

  const save = async (e: any) => {
    e.preventDefault()
    if (!form.name) return toast.error('Nom requis')
    setLoading(true)
    try {
      if (editing) await updateSkill(editing._id, form)
      else await createSkill(form)
      toast.success(editing ? 'Skill mis à jour' : 'Skill créé')
      setModal(false); load()
    } catch { toast.error('Erreur') }
    finally { setLoading(false) }
  }

  const remove = async (id: string, name: string) => {
    if (!confirm(`Supprimer "${name}" ?`)) return
    try { await deleteSkill(id); toast.success('Supprimé'); load() }
    catch { toast.error('Erreur') }
  }

  const field = (name: string) => (e: any) => setForm((f: any) => ({ ...f, [name]: e.target.value }))

  // Group by category
  const grouped = skills.reduce((acc: any, s: any) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Compétences</h1>
          <p className="text-[#8B949E] text-sm mt-1">{skills.length} skill(s)</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2 text-sm">
          <FiPlus size={16} /> Nouveau skill
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-12 text-center">
          <p className="text-[#8B949E]">Aucun skill. Ajoutez vos compétences !</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {Object.entries(grouped).map(([cat, catSkills]: any) => (
            <div key={cat}>
              <h2 className="font-display font-bold text-white mb-3 text-sm uppercase tracking-widest opacity-60">{cat}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {catSkills.map((s: any) => (
                  <div key={s._id} className="bg-[#161B22] border border-[#21262D] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {s.icon && <span className="text-xl">{s.icon}</span>}
                        <span className="font-body font-medium text-white text-sm">{s.name}</span>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(s)}
                                className="p-1.5 rounded text-[#8B949E] hover:text-primary hover:bg-primary/10 transition-colors">
                          <FiEdit2 size={13} />
                        </button>
                        <button onClick={() => remove(s._id, s.name)}
                                className="p-1.5 rounded text-[#8B949E] hover:text-red-400 hover:bg-red-500/10 transition-colors">
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="skill-bar flex-1">
                        <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                      </div>
                      <span className="font-mono text-xs text-primary w-8 text-right">{s.level}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#161B22] border border-[#21262D] rounded-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-[#21262D]">
              <h2 className="font-display font-bold text-white">{editing ? 'Modifier' : 'Nouveau'} skill</h2>
              <button onClick={() => setModal(false)} className="text-[#8B949E] hover:text-white"><FiX size={20} /></button>
            </div>
            <form onSubmit={save} className="p-5 flex flex-col gap-4">
              <div>
                <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Nom *</label>
                <input value={form.name} onChange={field('name')} placeholder="React" className="input-dark" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Catégorie</label>
                  <select value={form.category} onChange={field('category')} className="input-dark">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Icône (emoji)</label>
                  <input value={form.icon} onChange={field('icon')} placeholder="⚛️" className="input-dark" />
                </div>
              </div>
              <div>
                <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Niveau : <span className="text-primary">{form.level}%</span></label>
                <input type="range" min={0} max={100} value={form.level} onChange={field('level')}
                       className="w-full accent-primary cursor-pointer" />
              </div>
              <div>
                <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Ordre</label>
                <input type="number" value={form.order} onChange={field('order')} className="input-dark w-24" />
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setModal(false)} className="btn-outline flex-1 text-sm py-2.5">Annuler</button>
                <button type="submit" disabled={loading} className="btn-primary flex-1 text-sm py-2.5">
                  {loading ? 'Enregistrement...' : (editing ? 'Mettre à jour' : 'Créer')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
