import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiDownload, FiArrowRight, FiCode, FiServer, FiDatabase } from 'react-icons/fi'
import Navbar from '../../components/public/Navbar'
import Footer from '../../components/public/Footer'
import ProjectCard from '../../components/public/ProjectCard'
import SkillBar from '../../components/public/SkillBar'
import SectionWrapper from '../../components/public/SectionWrapper'
import { getProfile, getFeaturedProjects, getSkills } from '../../utils/api'

export default function HomePage() {
  const [profile, setProfile] = useState<any>(null)
  const [projects, setProjects] = useState<any[]>([])
  const [skills, setSkills] = useState<any[]>([])
  const [heroVisible, setHeroVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setHeroVisible(true), 100)
    Promise.all([getProfile(), getFeaturedProjects(), getSkills()]).then(([p, pr, sk]) => {
      setProfile(p)
      setProjects(pr)
      setSkills(sk)
    }).catch(() => {})
  }, [])

  // Group skills by category
  const skillsByCategory = skills.reduce((acc: any, s: any) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  const categoryIcons: any = { Frontend: FiCode, Backend: FiServer, Database: FiDatabase }

  return (
    <div className="min-h-screen bg-[#080C10]">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center grid-bg overflow-hidden pt-16">
        {/* Ambient blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-[120px]"
             style={{ background: 'radial-gradient(circle, #00F5A0, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-[100px]"
             style={{ background: 'radial-gradient(circle, #00D9FF, transparent)' }} />

        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className={`transition-all duration-1000 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="inline-flex items-center gap-2 bg-[#161B22] border border-[#21262D] rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono text-xs text-[#8B949E]">Disponible pour missions</span>
            </div>

            <h1 className="section-title mb-4">
              <span className="text-white">Bonjour, je suis</span>
              <br />
              <span className="gradient-text">{profile?.name || 'Votre Nom'}</span>
            </h1>

            <p className="font-display font-semibold text-xl text-[#8B949E] mb-4">
              {profile?.title || 'Ingénieur Informatique Full Stack'}
            </p>

            <p className="font-body text-[#8B949E] leading-relaxed mb-8 max-w-lg">
              {profile?.bio || "Passionné par le développement web et les nouvelles technologies. Je crée des applications performantes, scalables et élégantes."}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary flex items-center gap-2">
                Voir mes projets <FiArrowRight size={16} />
              </Link>
              {profile?.cvUrl && (
                <a href={profile.cvUrl} download className="btn-outline flex items-center gap-2">
                  <FiDownload size={16} /> Télécharger CV
                </a>
              )}
            </div>

            <div className="flex items-center gap-4 mt-8">
              {profile?.github && (
                <a href={profile.github} target="_blank" rel="noreferrer"
                   className="text-[#8B949E] hover:text-primary transition-colors">
                  <FiGithub size={20} />
                </a>
              )}
              {profile?.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer"
                   className="text-[#8B949E] hover:text-accent transition-colors">
                  <FiLinkedin size={20} />
                </a>
              )}
              {profile?.yearsOfExperience > 0 && (
                <span className="font-mono text-xs text-[#8B949E] ml-2">
                  {profile.yearsOfExperience}+ ans d'expérience
                </span>
              )}
            </div>
          </div>

          {/* Avatar / Code card */}
          <div className={`flex justify-center transition-all duration-1000 delay-300 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {profile?.avatarUrl ? (
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl blur-xl opacity-20"
                     style={{ background: 'linear-gradient(135deg, #00F5A0, #00D9FF)' }} />
                <img src={profile.avatarUrl} alt={profile.name}
                     className="relative w-72 h-72 object-cover rounded-2xl border border-[#21262D]" />
              </div>
            ) : (
              <div className="relative w-full max-w-sm">
                <div className="absolute inset-0 rounded-2xl blur-xl opacity-10"
                     style={{ background: 'linear-gradient(135deg, #00F5A0, #00D9FF)' }} />
                <div className="relative bg-[#161B22] border border-[#21262D] rounded-2xl p-6 font-mono text-sm animate-float">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-3 h-3 rounded-full bg-red-500/60" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <span className="w-3 h-3 rounded-full bg-green-500/60" />
                    <span className="ml-2 text-xs text-[#8B949E]">portfolio.ts</span>
                  </div>
                  <div className="space-y-1 text-xs leading-relaxed">
                    <p><span className="text-accent">const</span> <span className="text-primary">dev</span> = {'{'}</p>
                    <p className="ml-4"><span className="text-[#8B949E]">name:</span> <span className="text-yellow-300">"{profile?.name || 'Votre Nom'}"</span>,</p>
                    <p className="ml-4"><span className="text-[#8B949E]">role:</span> <span className="text-yellow-300">"Full Stack Dev"</span>,</p>
                    <p className="ml-4"><span className="text-[#8B949E]">stack:</span> [</p>
                    <p className="ml-8"><span className="text-yellow-300">"React"</span>, <span className="text-yellow-300">"NestJS"</span>,</p>
                    <p className="ml-8"><span className="text-yellow-300">"MongoDB"</span>, <span className="text-yellow-300">"TypeScript"</span></p>
                    <p className="ml-4">],</p>
                    <p className="ml-4"><span className="text-[#8B949E]">available:</span> <span className="text-primary">true</span></p>
                    <p>{'}'};</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-mono text-xs text-[#8B949E]">scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#8B949E] to-transparent" />
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────────── */}
      <SectionWrapper>
        <section className="py-12 border-y border-[#21262D] bg-[#0D1117]">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Projets réalisés', value: projects.length || '10+' },
              { label: 'Années d\'expérience', value: `${profile?.yearsOfExperience || 3}+` },
              { label: 'Technologies', value: `${skills.length || 20}+` },
              { label: 'Disponibilité', value: '100%' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-display font-bold text-3xl gradient-text">{stat.value}</p>
                <p className="font-body text-sm text-[#8B949E] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </SectionWrapper>

      {/* ── SKILLS ───────────────────────────────────────────────────────────── */}
      {skills.length > 0 && (
        <SectionWrapper>
          <section className="py-20 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-14">
                <p className="font-mono text-xs text-primary mb-2">// compétences</p>
                <h2 className="section-title text-white">Mon Stack Technique</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(skillsByCategory).map(([cat, catSkills]: any) => {
                  const Icon = categoryIcons[cat] || FiCode
                  return (
                    <div key={cat} className="bg-[#161B22] border border-[#21262D] rounded-xl p-6">
                      <div className="flex items-center gap-2 mb-5">
                        <Icon size={18} className="text-primary" />
                        <h3 className="font-display font-bold text-white">{cat}</h3>
                      </div>
                      <div className="space-y-4">
                        {catSkills.map((s: any) => <SkillBar key={s._id} skill={s} />)}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        </SectionWrapper>
      )}

      {/* ── FEATURED PROJECTS ────────────────────────────────────────────────── */}
      {projects.length > 0 && (
        <SectionWrapper>
          <section className="py-20 px-6 bg-[#0D1117]">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-end justify-between mb-14">
                <div>
                  <p className="font-mono text-xs text-primary mb-2">// projets</p>
                  <h2 className="section-title text-white">Projets en Vedette</h2>
                </div>
                <Link to="/projects" className="btn-outline hidden md:flex items-center gap-2 text-sm">
                  Tous les projets <FiArrowRight size={14} />
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.slice(0, 3).map(p => <ProjectCard key={p._id} project={p} />)}
              </div>
              <div className="mt-8 md:hidden">
                <Link to="/projects" className="btn-outline w-full text-center block py-3">
                  Tous les projets →
                </Link>
              </div>
            </div>
          </section>
        </SectionWrapper>
      )}

      {/* ── CTA CONTACT ──────────────────────────────────────────────────────── */}
      <SectionWrapper>
        <section className="py-20 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-mono text-xs text-primary mb-3">// contact</p>
            <h2 className="section-title text-white mb-4">Travaillons Ensemble</h2>
            <p className="text-[#8B949E] leading-relaxed mb-8">
              Vous avez un projet en tête ? Je suis disponible pour des missions freelance,
              des CDI ou des collaborations open source.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
              Démarrer un projet <FiArrowRight size={16} />
            </Link>
          </div>
        </section>
      </SectionWrapper>

      <Footer />
    </div>
  )
}
