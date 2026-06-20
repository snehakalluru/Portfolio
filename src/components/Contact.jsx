import React from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="contact-panel relative overflow-hidden rounded-[2rem] border border-white/[0.09] px-6 py-12 sm:px-12 sm:py-16">
        <div className="contact-grid" aria-hidden="true" />
        <div className="absolute -right-28 -top-28 h-72 w-72 rounded-full bg-cyan-400/15 blur-[100px]" />
        <div className="absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-violet-500/15 blur-[100px]" />
        <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="section-kicker">Have an idea?</p>
            <h2 className="max-w-3xl font-grotesk text-4xl font-bold leading-tight tracking-[-.04em] text-white sm:text-5xl lg:text-6xl">Let’s turn it into something people <span className="text-gradient">love to use.</span></h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">I’m open to internships, product collaborations and ambitious ideas. If you’re building something meaningful, I’d love to hear about it.</p>
          </div>
          <a href="mailto:snehakalluru91@gmail.com?subject=Let%27s%20build%20something" className="button-primary group w-fit px-6 py-3.5 text-base">Start a conversation <span className="transition-transform group-hover:translate-x-1">→</span></a>
        </div>

        <div className="relative mt-12 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-3">
          <a href="mailto:snehakalluru91@gmail.com" className="contact-link"><span>Email</span><strong>snehakalluru91@gmail.com</strong></a>
          <a href="https://www.linkedin.com/in/snehakalluru" target="_blank" rel="noreferrer" className="contact-link"><span>LinkedIn</span><strong>/in/snehakalluru ↗</strong></a>
          <a href="https://github.com/snehakalluru" target="_blank" rel="noreferrer" className="contact-link"><span>GitHub</span><strong>/snehakalluru ↗</strong></a>
        </div>
      </motion.div>
    </section>
  )
}
