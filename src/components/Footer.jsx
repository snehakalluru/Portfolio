import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t border-white/[0.06] bg-black/20 py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-slate-500 sm:flex-row">
        <span>© 2026 Kalluru Sneha. Built with intention.</span>
        <a href="#home" className="transition hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  )
}
