import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FiGithub, FiExternalLink, FiArrowLeft } from 'react-icons/fi'
import Navbar from '../../components/public/Navbar'
import Footer from '../../components/public/Footer'
import { getProject } from '../../utils/api'

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) getProject(id).then(p => { setProject(p); setLoading(false) }).catch(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="min-h-screen bg-[#080C10] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!project) return (
    <div className="min-h-screen bg-[#080C10] flex flex-col items-center justify-center gap-4">
      <p className="font-mono text-[#8B949E]">Projet introuvable</p>
      <Link to="/projects" className="btn-primary">Retour aux projets</Link>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#080C10]">
      <Navbar />
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <Link to="/projects" className="inline-flex items-center gap-2 text-[#8B949E] hover:text-primary transition-colors mb-8 text-sm">
            <FiArrowLeft size={16} /> Retour aux projets
          </Link>

          {/* Image */}
          {project.imageUrl && (
            <div className="rounded-xl overflow-hidden border border-[#21262D] mb-8 h-64 md:h-80">
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
            </div>
          )}

          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <h1 className="font-display font-bold text-3xl text-white mb-2">{project.title}</h1>
              {project.featured && <span className="tag">⭐ Featured</span>}
            </div>
            <div className="flex gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2 text-sm py-2 px-4">
                  <FiGithub size={16} /> GitHub
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary flex items-center gap-2 text-sm py-2 px-4">
                  <FiExternalLink size={16} /> Demo Live
                </a>
              )}
            </div>
          </div>

          {/* Tags */}
          {project.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((t: string) => <span key={t} className="tag">{t}</span>)}
            </div>
          )}

          {/* Description */}
          <div className="bg-[#161B22] border border-[#21262D] rounded-xl p-6">
            <h2 className="font-display font-bold text-white mb-4">À propos du projet</h2>
            <p className="text-[#8B949E] leading-relaxed">{project.longDescription || project.description}</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
