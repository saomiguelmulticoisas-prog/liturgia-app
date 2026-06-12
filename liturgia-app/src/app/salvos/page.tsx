'use client'
// src/app/salvos/page.tsx

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import NavBar from '@/components/NavBar'
import { getFavoritos } from '@/lib/queries'
import { getLiturgiaPorData } from '@/lib/queries'
import { formatarDiaMes, COR_DOT } from '@/lib/utils'
import type { Liturgia, CorLiturgica } from '@/types/liturgia'

export default function PaginaSalvos() {
  const [liturgias, setLiturgias] = useState<Liturgia[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const ids = getFavoritos()
    if (ids.length === 0) { setCarregando(false); return }

    // Os favoritos são IDs; precisamos buscar por data (salvar data junto do id seria mais eficiente)
    // Por simplicidade, usamos dados do localStorage com a data embutida
    const datasStr = localStorage.getItem('liturgia_favoritos_datas')
    const datas: Record<string, string> = datasStr ? JSON.parse(datasStr) : {}

    const datasParaBuscar = ids.map((id) => datas[id]).filter(Boolean) as string[]

    Promise.all(datasParaBuscar.map((d) => getLiturgiaPorData(d)))
      .then((results) => setLiturgias(results.filter(Boolean) as Liturgia[]))
      .finally(() => setCarregando(false))
  }, [])

  const cor = (l: Liturgia) => l.cor_liturgica as CorLiturgica | null

  return (
    <>
      <NavBar />
      <main className="max-w-folheto mx-auto pb-8 animate-fade-in">

        <div className="header-vinho px-5 pt-6 pb-10 relative">
          <div
            className="absolute bottom-0 left-0 right-0 h-5 rounded-t-3xl"
            style={{ background: 'var(--pergaminho)' }}
            aria-hidden
          />
          <h1 className="font-liturgica text-white text-2xl mb-1">Liturgias Salvas</h1>
          <p className="text-white/60 text-sm font-sans">Suas leituras favoritas</p>
        </div>

        <div className="px-5 pt-4">
          {carregando ? (
            <ul className="space-y-2 animate-pulse">
              {[1, 2, 3].map((i) => (
                <li key={i} className="h-20 rounded-xl bg-[var(--borda)] opacity-30" />
              ))}
            </ul>
          ) : liturgias.length === 0 ? (
            <div className="text-center py-12">
              <Heart size={40} className="mx-auto text-[var(--borda)] mb-4" />
              <h2 className="font-liturgica text-xl text-[var(--marrom)] mb-2">
                Nenhuma liturgia salva
              </h2>
              <p className="font-sans text-sm text-[var(--muted)] mb-6">
                Ao ler uma liturgia, toque no ❤️ para salvá-la aqui.
              </p>
              <Link href="/" className="btn-primario">
                Ver liturgia de hoje
              </Link>
            </div>
          ) : (
            <ul className="space-y-2">
              {liturgias.map((l) => {
                const { dia, mes } = formatarDiaMes(l.data)
                const lCor = cor(l)
                return (
                  <li key={l.id}>
                    <Link href={`/liturgia/${l.data}`} className="card-liturgia flex gap-3 items-center">
                      <div className="flex flex-col items-center min-w-[40px]">
                        <span className="font-liturgica text-2xl text-[var(--vinho)] leading-none">{dia}</span>
                        <span className="font-sans text-[0.6rem] text-[var(--muted)] uppercase tracking-wide">{mes}</span>
                      </div>
                      <div className="w-px self-stretch" style={{ background: 'var(--borda)' }} aria-hidden />
                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-sm font-medium text-[var(--marrom)] truncate">
                          {l.celebracao ?? `${l.dia_semana_lit ?? ''} — ${l.tempo_liturgico ?? ''}`}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          {lCor && <div className={`w-2 h-2 rounded-full ${COR_DOT[lCor]}`} aria-hidden />}
                          <p className="font-sans text-xs text-[var(--muted)] truncate">
                            {[l.leitura1_ref, l.evangelho_ref].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                      </div>
                      <Heart size={14} fill="currentColor" className="text-[var(--vinho)] flex-shrink-0" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </main>
    </>
  )
}
