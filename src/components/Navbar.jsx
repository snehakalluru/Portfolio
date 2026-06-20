import React, { useEffect, useState } from 'react'

export default function Navbar() {
  const [glass, setGlass] = useState(false)
  const [open, setOpen] = useState(false)
  const navItems = [['About', 'about'], ['Work', 'projects'], ['Skills', 'skills'], ['Milestones', 'achievements'], ['Contact', 'contact']]

  useEffect(() => {
    const onScroll = () => setGlass(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav className={`nav-shell mx-auto max-w-6xl transition-all duration-500 ${glass ? 'nav-shell-scrolled' : ''}`} aria-label="Primary navigation">
        <a href="#home" className="flex items-center gap-3" aria-label="Kalluru Sneha — Home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 font-grotesk text-sm font-bold text-white shadow-[0_0_24px_rgba(34,211,238,.18)]">KS</span>
          <span className="hidden leading-tight sm:block"><strong className="block text-sm text-white">Kalluru Sneha</strong><span className="text-[10px] uppercase tracking-[.18em] text-slate-500">Developer · Builder</span></span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, id]) => <li key={id}><a href={`#${id}`} className="nav-link">{label}</a></li>)}
        </ul>

        <div className="flex items-center gap-2">
          <a href="https://github.com/snehakalluru" target="_blank" rel="noopener noreferrer" className="nav-icon" aria-label="GitHub profile">GH</a>
          <a href="#contact" className="hidden rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(255,255,255,.15)] sm:inline-flex">Let’s talk</a>
          <button type="button" onClick={() => setOpen(value => !value)} className="nav-icon lg:hidden" aria-expanded={open} aria-label="Toggle navigation">{open ? '×' : '☰'}</button>
        </div>

        {open && <div className="absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl border border-white/10 bg-[#09111eeF] p-3 shadow-2xl backdrop-blur-2xl lg:hidden">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white">{label}</a>)}
        </div>}
      </nav>
    </header>
  )
}
