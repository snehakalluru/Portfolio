import React from 'react'
import { motion } from 'framer-motion'
import TechLogo from './TechLogo'

const projects = [
  {
    title: 'PLANORA',
    eyebrow: 'Student productivity, reimagined',
    description: 'An AI-assisted workspace that turns academic goals into focused daily plans, habits and measurable progress.',
    problem: 'Students often juggle disconnected planners, calendars and habit apps. Planora brings the entire study workflow into one calm dashboard.',
    stack: {
      Frontend: ['React', 'Tailwind CSS'],
      Backend: ['FastAPI', 'Python', 'SQLAlchemy', 'JWT Authentication'],
      Database: ['PostgreSQL'],
      Deployment: ['Vercel', 'Render']
    },
    features: ['AI Study Planner', 'Task Manager', 'Calendar', 'Analytics Dashboard'],
    previewStats: [['Today', '08 tasks'], ['Study streak', '12 days'], ['Focus rate', '92%']],
    liveUrl: 'https://planora-wh9j.onrender.com',
    githubUrl: 'https://github.com/snehakalluru/Planora',
    theme: 'violet',
    metric: 'One intelligent workspace'
  },
  {
    title: 'VIBETRIBE',
    eyebrow: 'Community that creates together',
    description: 'A full-stack student community platform for discovering hackathons, forming teams and running campus clubs and events.',
    problem: 'Student opportunities and collaborators are scattered across chats and forms. VibeTribe makes discovery, matching and participation feel connected.',
    stack: {
      Frontend: ['React', 'React Bootstrap'],
      Backend: ['FastAPI', 'Python', 'JWT Authentication'],
      Database: ['Supabase', 'PostgreSQL'],
      Storage: ['Supabase Storage'],
      Deployment: ['Vercel', 'Render']
    },
    features: ['Hackathons', 'Events', 'Clubs', 'Team Matching', 'Authentication'],
    previewStats: [['Live events', '24'], ['Active clubs', '08'], ['Open teams', '12']],
    liveUrl: 'https://vibetribe-two.vercel.app',
    githubUrl: 'https://github.com/vibetribe-web',
    theme: 'cyan',
    metric: 'Built for 1,000+ students'
  },
  {
    title: 'RESUMEFORGE',
    eyebrow: 'From experience to opportunity',
    description: 'A privacy-friendly resume studio that helps candidates build, score and export polished ATS-ready resumes directly in the browser.',
    problem: 'Strong candidates lose opportunities to unclear writing and poor ATS formatting. ResumeForge uses transparent, rule-based analysis to improve structure, keyword relevance and job-description alignment.',
    stack: {
      Frontend: ['React.js', 'Vite', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
      PDF: ['html2pdf.js'],
      Storage: ['LocalStorage'],
      Deployment: ['Vercel']
    },
    features: ['ATS Resume Builder', 'Custom ATS Scoring', 'Keyword Matching', 'Job Description Analysis', 'Professional Templates', 'PDF Export'],
    previewStats: [['ATS score', '92/100'], ['Keywords', '18 found'], ['Export', 'PDF ready']],
    liveUrl: 'https://resume-forge-jet.vercel.app',
    githubUrl: 'https://github.com/snehakalluru/ResumeForge',
    theme: 'rose',
    metric: 'Rule-based, ATS-ready'
  }
]

const themes = {
  violet: { glow: 'from-violet-500/30 via-indigo-500/10 to-transparent', solid: 'bg-violet-400', soft: 'bg-violet-400/15 text-violet-200', line: 'from-violet-400 to-indigo-400' },
  cyan: { glow: 'from-cyan-500/30 via-blue-500/10 to-transparent', solid: 'bg-cyan-400', soft: 'bg-cyan-400/15 text-cyan-200', line: 'from-cyan-400 to-blue-400' },
  rose: { glow: 'from-rose-500/30 via-fuchsia-500/10 to-transparent', solid: 'bg-rose-400', soft: 'bg-rose-400/15 text-rose-200', line: 'from-rose-400 to-fuchsia-400' }
}

function BrowserMockup({ project }) {
  const theme = themes[project.theme]
  return (
    <div className="project-perspective relative">
      <div className={`absolute -inset-8 bg-gradient-to-br ${theme.glow} blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100`} />
      <div className="project-screen relative overflow-hidden rounded-xl border border-white/10 bg-[#080d19] shadow-2xl">
        <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.035] px-3">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <div className="mx-auto flex w-1/2 items-center justify-center rounded-md border border-white/[0.05] bg-black/20 py-1 text-[8px] text-slate-500">
            {project.liveUrl.replace('https://', '')}
          </div>
        </div>
        <div className="grid min-h-[260px] grid-cols-[58px_1fr] sm:min-h-[310px] sm:grid-cols-[74px_1fr]">
          <aside className="border-r border-white/[0.06] bg-white/[0.018] p-3">
            <div className={`mx-auto mb-7 h-7 w-7 rounded-lg ${theme.soft}`} />
            {[0, 1, 2, 3, 4].map(item => <div key={item} className={`mx-auto mb-4 h-2 rounded-full ${item === 0 ? `${theme.solid} w-8` : 'w-6 bg-white/10'}`} />)}
          </aside>
          <div className="p-4 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="mb-2 h-2 w-20 rounded-full bg-white/10" />
                <div className="h-4 w-36 rounded-full bg-white/80" />
              </div>
              <div className={`rounded-lg px-3 py-2 text-[8px] font-semibold ${theme.soft}`}>+ New</div>
            </div>
            <div className="mb-4 grid grid-cols-3 gap-2 sm:gap-3">
              {project.previewStats.map(([label, value], index) => (
                <div key={label} className="rounded-lg border border-white/[0.06] bg-white/[0.035] p-2.5 sm:p-3">
                  <div className="truncate text-[8px] font-medium uppercase tracking-wider text-slate-500 sm:text-[9px]">{label}</div>
                  <div className="mt-2 truncate font-grotesk text-sm font-semibold text-white sm:text-lg">{value}</div>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]"><div className={`h-full bg-gradient-to-r ${theme.line}`} style={{ width: `${[68, 42, 84][index]}%` }} /></div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-[1.35fr_.65fr] gap-2 sm:gap-3">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                <div className="mb-4 flex items-end gap-1.5 sm:h-24">
                  {[32, 54, 40, 78, 60, 88, 66, 92].map((height, index) => <span key={index} className={`flex-1 rounded-t-sm bg-gradient-to-t ${theme.line} opacity-70`} style={{ height: `${height}%` }} />)}
                </div>
                <div className="h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-3">
                <div className={`mx-auto my-2 h-14 w-14 rounded-full border-[7px] border-white/[0.06] border-t-current ${theme.soft}`} />
                <div className="mx-auto mt-4 h-1.5 w-2/3 rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const theme = themes[project.theme]

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55 }}
      className="premium-card group overflow-hidden p-5 sm:p-8"
    >
      <div className={`grid items-center gap-9 lg:grid-cols-[1.08fr_.92fr] ${index % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <BrowserMockup project={project} />

        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${theme.soft}`}>Case study</span>
            <span className="text-xs uppercase tracking-[0.18em] text-slate-500">{project.eyebrow}</span>
          </div>
          <h3 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{project.title}</h3>
          <p className="mt-4 leading-7 text-slate-300">{project.description}</p>

          <div className="mt-6 rounded-xl border border-white/[0.06] bg-black/20 p-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Problem solved</p>
            <p className="text-sm leading-6 text-slate-400">{project.problem}</p>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Key features</p>
            <div className="flex flex-wrap gap-2">
              {project.features.map(feature => <span key={feature} className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-xs text-slate-300">{feature}</span>)}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Technology</p>
            <div className="space-y-3">
              {Object.entries(project.stack).map(([category, technologies]) => (
                <div key={category} className="grid gap-2 sm:grid-cols-[78px_1fr] sm:items-start">
                  <span className="pt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{category}</span>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map(technology => (
                      <div key={technology} title={technology} className="group flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.035] px-2.5 py-2 text-xs text-slate-300 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]">
                        <TechLogo name={technology} />
                        <span>{technology}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button-primary">Live demo <span aria-hidden="true">↗</span></a>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button-secondary"><TechLogo name="GitHub" /> View GitHub</a>
            <span className="ml-auto hidden text-xs text-slate-500 sm:inline">{project.metric}</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <div className="section-orb -right-52 top-1/3 bg-violet-500/10" />
      <div className="mb-12 max-w-2xl">
        <p className="section-kicker">Selected work</p>
        <h2 className="section-title">Products built around real problems.</h2>
        <p className="section-copy">From idea to interface, API and deployment—each project is designed as a complete product, not just a code sample.</p>
      </div>
      <div className="space-y-8">
        {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
      </div>
    </section>
  )
}
