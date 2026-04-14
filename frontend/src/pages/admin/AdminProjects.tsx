import { useEffect, useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiStar } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { getProjects, createProject, updateProject, deleteProject } from '../../utils/api'

const empty = { title: '', description: '', longDescription: '', imageUrl: '', tags: '', githubUrl: '', liveUrl: '', featured: false, order: 0 }

export default function AdminProjects() {
  const [projects, setProjects] = useState<any[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<any>(null)
  const [form, setForm] = useState<any>(empty)
  const [loading, setLoading] = useState(false)

  const load = () => getProjects().then(setProjects).catch(() => {})
  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(empty); setModal(true) }
  const openEdit = (p: any) => {
    setEditing(p)
    setForm({ ...p, tags: (p.tags || []).join(', ') })
    setModal(true)
  }

  const save = async (e: any) => {
    e.preventDefault()
    if (!form.title || !form.description) return toast.error('Titre et description requis')
    setLoading(true)
    try {
      const data = { ...form, tags: form.tags.split(',').map((t: string) => t.trim()).filter(Boolean) }
      if (editing) await updateProject(editing._id, data)
      else await createProject(data)
      toast.success(editing ? 'Projet mis à jour' : 'Projet créé')
      setModal(false)
      load()
    } catch { toast.error('Erreur') }
    finally { setLoading(false) }
  }

  const remove = async (id: string, title: string) => {
    if (!confirm(`Supprimer "${title}" ?`)) return
    try { await deleteProject(id); toast.success('Supprimé'); load() }
    catch { toast.error('Erreur') }
  }

  const field = (name: string) => (e: any) => setForm((f: any) => ({ ...f, [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Projets</h1>
          <p className="text-[#8B949E] text-sm mt-1">{projects.length} projet(s)</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2 text-sm">
          <FiPlus size={16} /> Nouveau projet
        </button>
      </div>

      {/* List */}
      {projects.length === 0 ? (
        <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-12 text-center">
          <p className="font-mono text-4xl text-[#21262D] mb-3">{'</>'}</p>
          <p className="text-[#8B949E]">Aucun projet. Créez-en un !</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {projects.map(p => (
            <div key={p._id} className="bg-[#161B22] border border-[#21262D] rounded-xl p-5 flex items-center gap-4">
              {p.imageUrl ? (
                <img src={p.imageUrl} alt={p.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0 border border-[#21262D]" />
              ) : (
                <div className="w-14 h-14 rounded-lg bg-[#0D1117] flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-lg text-[#21262D]">{'</>'}</span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-bold text-white truncate">{p.title}</h3>
                  {p.featured && <FiStar size={14} className="text-yellow-400 flex-shrink-0" />}
                </div>
                <p className="text-[#8B949E] text-sm truncate mt-0.5">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {(p.tags || []).slice(0, 4).map((t: string) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => openEdit(p)}
                        className="p-2 rounded-lg text-[#8B949E] hover:text-primary hover:bg-primary/10 transition-colors">
                  <FiEdit2 size={16} />
                </button>
                <button onClick={() => remove(p._id, p.title)}
                        className="p-2 rounded-lg text-[#8B949E] hover:text-red-400 hover:bg-red-500/10 transition-colors">
                  <FiTrash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#161B22] border border-[#21262D] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-[#21262D]">
              <h2 className="font-display font-bold text-white">{editing ? 'Modifier' : 'Nouveau'} projet</h2>
              <button onClick={() => setModal(false)} className="text-[#8B949E] hover:text-white"><FiX size={20} /></button>
            </div>
            <form onSubmit={save} className="p-5 flex flex-col gap-4">
              {[
                { label: 'Titre *', name: 'title', placeholder: 'Mon Super Projet' },
                { label: 'Image URL', name: 'imageUrl', placeholder: 'https://...' },
                { label: 'GitHub URL', name: 'githubUrl', placeholder: 'https://github.com/...' },
                { label: 'Demo URL', name: 'liveUrl', placeholder: 'https://...' },
                { label: 'Tags (séparés par virgule)', name: 'tags', placeholder: 'React, NestJS, MongoDB' },
              ].map(({ label, name, placeholder }) => (
                <div key={name}>
                  <label className="font-mono text-xs text-[#8B949E] block mb-1.5">{label}</label>
                  <input value={form[name]} onChange={field(name)} placeholder={placeholder} className="input-dark" />
                </div>
              ))}
              <div>
                <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Description courte *</label>
                <textarea value={form.description} onChange={field('description')} rows={2} className="input-dark resize-none" />
              </div>
              <div>
                <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Description longue</label>
                <textarea value={form.longDescription} onChange={field('longDescription')} rows={4} className="input-dark resize-none" />
              </div>
              <div className="flex items-center gap-3">
                <div>
                  <label className="font-mono text-xs text-[#8B949E] block mb-1.5">Ordre</label>
                  <input type="number" value={form.order} onChange={field('order')} className="input-dark w-20" />
                </div>
                <label className="flex items-center gap-2 cursor-pointer mt-5">
                  <input type="checkbox" checked={form.featured} onChange={field('featured')}
                         className="w-4 h-4 accent-primary" />
                  <span className="text-sm text-[#8B949E]">Projet mis en avant</span>
                </label>
              </div>
              <div className="flex gap-3 pt-2">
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
