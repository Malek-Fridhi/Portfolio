import { useEffect, useRef, useState } from 'react'

interface Skill {
  _id: string
  name: string
  level: number
  category: string
  icon?: string
}

export default function SkillBar({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          {skill.icon && <span className="text-lg">{skill.icon}</span>}
          <span className="font-body font-medium text-sm text-white">{skill.name}</span>
        </div>
        <span className="font-mono text-xs text-primary">{skill.level}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-bar-fill" style={{ width: visible ? `${skill.level}%` : '0%' }} />
      </div>
    </div>
  )
}
