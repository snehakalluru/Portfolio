import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import profileImage from '../assets/profile.jpg'

const roles = ['Full Stack Developer', 'AI Product Builder', 'Problem Solver']

export default function Hero() {
  return (
    <section id="home" className="hero-shell relative isolate scroll-mt-24 overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-28">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.15fr_.85fr] lg:gap-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-200 shadow-[0_0_30px_rgba(52,211,153,.08)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            Open to internships and product collaborations
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[.28em] text-cyan-300">Hello, I’m Sneha</p>
          <h1 className="hero-title max-w-3xl font-grotesk text-5xl font-bold leading-[.98] tracking-[-.055em] text-white sm:text-6xl lg:text-[5.1rem]">
            I build digital products that feel <span className="text-gradient">effortless.</span>
          </h1>
          <div className="mt-6 flex min-h-8 items-center gap-3 text-lg text-slate-300 sm:text-xl">
            <span className="h-px w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
            <Typewriter words={roles} />
          </div>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
            Computer Science student crafting thoughtful full-stack and AI-powered experiences—from the first idea to a polished, deployed product.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="button-primary px-5 py-3">Explore my work <span aria-hidden="true">↘</span></a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="button-secondary px-5 py-3">View résumé <span aria-hidden="true">↗</span></a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 border-y border-white/[0.07] py-5">
            {[
              ['03', 'Products shipped'],
              ['1K+', 'Users in scope'],
              ['100%', 'Builder mindset']
            ].map(([value, label], index) => (
              <div key={label} className={index ? 'border-l border-white/[0.07] pl-5 sm:pl-7' : ''}>
                <strong className="block font-grotesk text-xl font-semibold text-white sm:text-2xl">{value}</strong>
                <span className="mt-1 block text-[10px] uppercase tracking-wider text-slate-500 sm:text-xs">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, delay: .12 }} className="relative mx-auto w-72 shrink-0 sm:w-80 md:w-full md:max-w-[390px]">
          <div className="profile-orbit relative aspect-square">
            <div className="absolute inset-[-10%] rounded-full border border-dashed border-cyan-300/15" />
            <div className="absolute inset-[-4%] rounded-full border border-violet-300/20" />
            <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-violet-500/25 via-cyan-400/15 to-transparent blur-3xl" />
            <div className="profile-frame relative h-full w-full overflow-hidden rounded-full p-[2px]">
              <div className="h-full w-full rounded-full bg-[#08111f] p-2">
                <img src={profileImage} alt="Kalluru Sneha" className="h-full w-full rounded-full object-cover object-top" />
              </div>
            </div>

            <div className="floating-chip left-[-12%] top-[18%]">
              <span className="text-cyan-300">✦</span><span>React</span>
            </div>
            <div className="floating-chip right-[-12%] top-[28%]" style={{ animationDelay: '-1.4s' }}>
              <span className="text-violet-300">⌁</span><span>FastAPI</span>
            </div>
            <div className="floating-chip bottom-[7%] right-[-5%]" style={{ animationDelay: '-2.3s' }}>
              <span className="text-emerald-300">●</span><span>AI products</span>
            </div>
          </div>
          <div className="mx-auto mt-9 flex w-fit items-center gap-2 text-xs text-slate-500">
            <span className="h-px w-8 bg-white/10" /> Based in India · Building worldwide <span className="h-px w-8 bg-white/10" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Typewriter({ words = [], speed = 72, pause = 1700 }) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)
  const currentWord = words[index] ?? ''

  useEffect(() => {
    if (!words.length) return
    let timeout
    if (!reverse && subIndex === currentWord.length) timeout = setTimeout(() => setReverse(true), pause)
    else if (reverse && subIndex === 0) timeout = setTimeout(() => { setReverse(false); setIndex(value => (value + 1) % words.length) }, speed)
    else timeout = setTimeout(() => setSubIndex(value => value + (reverse ? -1 : 1)), reverse ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [currentWord, pause, reverse, speed, subIndex, words.length])

  return <span className="font-medium text-slate-200">{currentWord.substring(0, Math.max(0, subIndex))}<span className="type-caret" aria-hidden="true" /></span>
}
