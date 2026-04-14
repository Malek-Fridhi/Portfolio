import { useEffect, useState } from 'react'
import Navbar from '../../components/public/Navbar'
import Footer from '../../components/public/Footer'
import ProjectCard from '../../components/public/ProjectCard'
import { getProjects } from '../../utils/api'

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [filter, setFilter] = useState('Tous')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProjects().then(data => { setProjects(data); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const allTags = ['Tous', ...Array.from(new Set(projects.flatMap(p => p.tags || [])))]
  const filtered = filter === 'Tous' ? projects : projects.filter(p => p.tags?.includes(filter))

  return (
    <div className="min-h-screen bg-[#080C10]">
      <Navbar />
      <div className="pt-24 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="font-mono text-xs text-primary mb-2">// mes travaux</p>
            <h1 className="section-title text-white mb-4">Tous mes Projets</h1>
            <p className="text-[#8B949E] max-w-xl mx-auto">
              Une sélection de projets personnels et professionnels réalisés avec passion.
            </p>
          </div>

          {/* Tag filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {allTags.map(tag => (
              <button key={tag} onClick={() => setFilter(tag)}
                      className={`px-4 py-1.5 rounded-full text-sm font-body transition-all ${
                        filter === tag
                          ? 'bg-primary text-[#080C10] font-bold'
                          : 'bg-[#161B22] border border-[#21262D] text-[#8B949E] hover:border-primary hover:text-white'
                      }`}>
                {tag}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-[#161B22] border border-[#21262D] rounded-xl h-72 animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-[#8B949E]">
              <p className="font-mono text-4xl mb-4">{'{ }'}</p>
              <p>Aucun projet trouvé.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(p => <ProjectCard key={p._id} project={p} />)}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
