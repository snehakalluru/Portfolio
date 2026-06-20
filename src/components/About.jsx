import React from 'react'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-start">
        <div>
          <p className="section-kicker">About me</p>
          <h2 className="section-title">Building software that solves real problems.</h2>
          <p className="section-copy max-w-3xl">I am a Computer Science student passionate about building AI-powered applications that improve people's lives. I enjoy turning ideas into polished products using modern technologies, with a focus on full-stack development, scalable backend systems and thoughtful user experiences.</p>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3">
            {[
              ['01', 'Think in systems', 'Architecture that stays clear as products grow.'],
              ['02', 'Design for people', 'Interfaces that feel calm, useful and intentional.'],
              ['03', 'Ship the detail', 'From backend logic to the final interaction.']
            ].map(([number, title, copy]) => (
              <div key={title} className="bg-[#07101d] p-5 transition hover:bg-[#0a1423]">
                <span className="font-mono text-[10px] text-cyan-300/70">{number}</span>
                <strong className="mt-3 block font-grotesk text-sm text-white">{title}</strong>
                <span className="mt-1.5 block text-xs leading-5 text-slate-500">{copy}</span>
              </div>
            ))}
          </div>
        </div>

        <div id="experience" className="premium-card scroll-mt-24 p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Builder journey</h3>
            <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-300">In progress</span>
          </div>
          <ol className="relative space-y-5 border-l border-white/10 pl-5 text-sm text-slate-400">
            {[
              ['Foundation', 'Started with HTML, CSS and programming fundamentals'],
              ['Full stack', 'Completed GUVI HCL certification'],
              ['Product builder', 'Shipped Planora, VibeTribe and ResumeForge'],
              ['What’s next', 'Deepening DSA, system design, cloud and AI']
            ].map(([title, copy]) => (
              <li key={title} className="relative">
                <span className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(6,182,212,.7)]" />
                <strong className="block font-medium text-slate-200">{title}</strong>
                <span className="mt-1 block leading-5">{copy}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
