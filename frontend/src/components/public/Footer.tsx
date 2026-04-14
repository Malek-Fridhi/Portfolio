import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-[#21262D] bg-[#0D1117] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-lg">
          <span className="gradient-text">{'<'}</span>
          <span className="text-white">Dev</span>
          <span className="gradient-text">{'/>'}</span>
        </span>
        <p className="text-[#8B949E] text-sm">© {year} — Portfolio Ingénieur Informatique</p>
        <div className="flex items-center gap-4">
          {[
            { Icon: FiGithub,   href: '#' },
            { Icon: FiLinkedin, href: '#' },
            { Icon: FiTwitter,  href: '#' },
          ].map(({ Icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noreferrer"
               className="text-[#8B949E] hover:text-primary transition-colors">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
