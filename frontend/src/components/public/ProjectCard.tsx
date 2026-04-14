import { Link } from 'react-router-dom'
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi'

interface Project {
  _id: string
  title: string
  description: string
  imageUrl?: string
  tags?: string[]
  githubUrl?: string
  liveUrl?: string
  featured?: boolean
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card-hover bg-[#161B22] border border-[#21262D] rounded-xl overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative h-48 bg-[#0D1117] overflow-hidden">
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.title}
               className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-4xl text-[#21262D]">{'</>'}</span>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 tag">⭐ Featured</span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="font-display font-bold text-lg text-white">{project.title}</h3>
        <p className="text-[#8B949E] text-sm leading-relaxed line-clamp-2">{project.description}</p>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {project.tags.slice(0, 4).map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#21262D]">
          <div className="flex gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer"
                 className="text-[#8B949E] hover:text-primary transition-colors">
                <FiGithub size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer"
                 className="text-[#8B949E] hover:text-accent transition-colors">
                <FiExternalLink size={18} />
              </a>
            )}
          </div>
          <Link to={`/projects/${project._id}`}
                className="flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all">
            Voir plus <FiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
