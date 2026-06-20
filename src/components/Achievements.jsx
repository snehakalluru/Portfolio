import React from 'react'
import { motion } from 'framer-motion'

const achievements = [
  ['award', 'GUVI HCL Certified Full Stack Developer', 'Industry-focused certification in modern full-stack product development.', 'Certification'],
  ['rocket', 'Built Planora', 'AI-assisted productivity platform for planning, habits and academic insights.', 'Product'],
  ['globe', 'Built VibeTribe', 'Hackathon and team collaboration platform connecting student communities.', 'Product'],
  ['document', 'Built ResumeForge', 'Privacy-friendly ATS resume builder for stronger, role-ready applications.', 'Product'],
  ['code', 'Completed Digital Heroes Developer Trial', 'Successfully delivered the assigned developer evaluation task.', 'Engineering'],
  ['target', 'Selected for Technical Interviews', 'Shortlisted for multiple technical internship interview processes.', 'Recognition'],
  ['spark', 'AI Product Builder', 'Exploring practical AI experiences that solve genuine user problems.', 'Focus'],
  ['book', 'Continuous Learning', 'Building deeper knowledge in DSA, system design, cloud and AI.', 'Growth']
]

function MilestoneIcon({ name }) {
  const paths = {
    award: <><circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2 4.5 2-1-9"/></>,
    rocket: <><path d="M14 5c3.5-3.5 6-3 6-3s.5 2.5-3 6l-5 5-5-5 7-3Z"/><path d="m7 8-3 1-2 3 5 1m5 0 1 5-3 2-1-4"/><path d="M5 16c-2 1-2 3-2 3s2 0 3-2"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></>,
    document: <><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></>,
    code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
    spark: <><path d="m12 2 1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/></>,
    book: <><path d="M4 5c3-1 5 0 8 2v14c-3-2-5-3-8-2V5Zm16 0c-3-1-5 0-8 2v14c3-2 5-3 8-2V5Z"/></>
  }
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="section-kicker">Proof of progress</p>
          <h2 className="section-title">Built, learned and earned.</h2>
          <p className="section-copy">A growing record of shipped products, technical learning and opportunities earned through consistent work.</p>
          <div className="mt-8 hidden items-center gap-3 text-xs text-slate-500 lg:flex"><span className="h-px w-12 bg-gradient-to-r from-violet-400 to-cyan-400" /> Scroll through the journey</div>
        </div>

        <div className="relative space-y-3 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-gradient-to-b before:from-violet-400/50 before:via-cyan-400/30 before:to-transparent">
          {achievements.map(([icon, title, description, label], index) => (
            <motion.article key={title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .35 }} transition={{ delay: index * .04 }} className="milestone-card group relative ml-12 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.14] hover:bg-white/[0.045]">
              <div className="absolute -left-[3.05rem] top-5 grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-[#09111f] text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,.1)]"><MilestoneIcon name={icon} /></div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div><h3 className="font-grotesk font-semibold text-white">{title}</h3><p className="mt-1.5 text-sm leading-6 text-slate-400">{description}</p></div>
                <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[.18em] text-slate-600">{label}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
