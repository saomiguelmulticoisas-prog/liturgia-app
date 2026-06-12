'use client'
// src/components/NavBar.tsx

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, Search, Heart, Settings, Sun, Moon } from 'lucide-react'
import { toggleDarkMode } from '@/lib/utils'
import clsx from 'clsx'

const LINKS = [
  { href: '/',       icon: BookOpen, label: 'Início'  },
  { href: '/buscar', icon: Search,   label: 'Buscar'  },
  { href: '/salvos', icon: Heart,    label: 'Salvos'  },
  { href: '/admin',  icon: Settings, label: 'Admin'   },
]

export default function NavBar() {
  const path = usePathname()

  return (
    <>
      {/* Topo — visível só em desktop */}
      <header className="hidden sm:flex items-center justify-between px-6 py-3 header-vinho sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-dourado-400 text-xl select-none">✝</span>
          <span className="font-liturgica text-white text-lg tracking-wide">
            Liturgia Católica da Santa Missa
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {LINKS.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors',
                path === href
                  ? 'bg-white/15 text-white font-medium'
                  : 'text-white/70 hover:text-white hover:bg-white/10',
              )}
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
          <button
            onClick={toggleDarkMode}
            className="ml-2 p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            title="Alternar modo escuro"
            aria-label="Alternar modo escuro"
          >
            <Sun size={16} className="block dark:hidden" />
            <Moon size={16} className="hidden dark:block" />
          </button>
        </nav>
      </header>

      {/* Bottom bar — mobile */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 flex items-stretch border-t border-[var(--borda)] bg-[var(--pergaminho)]">
        {LINKS.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] transition-colors',
              path === href
                ? 'text-[var(--vinho)] font-medium'
                : 'text-[var(--muted)]',
            )}
          >
            <Icon size={20} />
            {label}
          </Link>
        ))}
        <button
          onClick={toggleDarkMode}
          className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] text-[var(--muted)]"
          aria-label="Alternar modo escuro"
        >
          <Sun size={20} className="block dark:hidden" />
          <Moon size={20} className="hidden dark:block" />
          <span>Modo</span>
        </button>
      </nav>

      {/* Espaço para bottom bar no mobile */}
      <div className="sm:hidden h-16" aria-hidden />
    </>
  )
}
