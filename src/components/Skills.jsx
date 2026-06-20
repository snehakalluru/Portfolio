import React from 'react'
import { motion } from 'framer-motion'
import TechLogo from './TechLogo'

const groups = [
  { title: 'Frontend', accent: '#06B6D4', skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Backend', accent: '#8B5CF6', skills: ['Python', 'FastAPI', 'Django', 'Node.js'] },
  { title: 'Database', accent: '#22C55E', skills: ['PostgreSQL', 'Supabase', 'MongoDB'] },
  { title: 'AI & APIs', accent: '#F59E0B', skills: ['OpenAI API', 'Gemini API', 'Prompt Engineering'] },
  { title: 'Tools & Platforms', accent: '#EC4899', skills: ['Git', 'GitHub', 'Vercel', 'Render', 'VS Code', 'Figma'] }
]

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <div className="section-orb -left-48 top-24 bg-cyan-500/10" />
      <div className="mb-10 max-w-2xl">
        <p className="section-kicker">Technical toolkit</p>
        <h2 className="section-title">Technologies I use to ship products.</h2>
        <p className="section-copy">A modern full-stack toolkit spanning polished interfaces, scalable APIs, data platforms and AI-powered experiences.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((group, groupIndex) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: groupIndex * 0.06 }}
            className={`premium-card group/category p-6 ${groupIndex === groups.length - 1 ? 'md:col-span-2' : ''}`}
            style={{ '--skill-accent': group.accent }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--skill-accent)] shadow-[0_0_18px_var(--skill-accent)]" />
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
              <span className="ml-auto text-[10px] font-medium uppercase tracking-[.16em] text-slate-500">{group.skills.length} technologies</span>
            </div>
            <div className={`grid gap-3 ${groupIndex === groups.length - 1 ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-6' : 'grid-cols-2 sm:grid-cols-3'}`}>
              {group.skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: groupIndex * 0.05 + index * 0.04 }}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.035] p-4 text-center transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <span className="absolute inset-x-5 bottom-0 h-px origin-left scale-x-0 bg-[var(--skill-accent)] transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-black/20 ring-1 ring-white/[0.06]">
                    <TechLogo name={skill} size="lg" />
                  </div>
                  <span className="text-xs font-medium text-slate-300">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
