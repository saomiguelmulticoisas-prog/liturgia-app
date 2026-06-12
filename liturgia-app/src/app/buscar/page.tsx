'use client'
// src/app/buscar/page.tsx

import { useState, useEffect, useCallback } from 'react'
import { Search, X } from 'lucide-react'
import Link from 'next/link'
import NavBar from '@/components/NavBar'
import { buscarLiturgias, getLiturgiasRecentes } from '@/lib/queries'
import { formatarDiaMes, COR_DOT } from '@/lib/utils'
import type { LiturgiaSummary, CorLiturgica } from '@/types/liturgia'

const CHIPS = [
  { label: 'Solenidades',   valor: 'solenidade' },
  { label: 'Festas',        valor: 'festa' },
  { label: 'Memórias',      valor: 'memorial' },
  { label: 'Tempo Comum',   valor: 'Tempo Comum' },
  { label: 'Quaresma',      valor: 'Quaresma' },
  { label: 'Advento',       valor: 'Advento' },
  { label: 'Páscoa',        valor: 'Páscoa' },
  { label: 'Natal',         valor: 'Natal' },
]

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

export default function PaginaBuscar() {
  const [termo, setTermo]       = useState('')
  const [dataBusca, setData]    = useState('')
  const [chipAtivo, setChip]    = useState<string | null>(null)
  const [resultados, setResultados] = useState<LiturgiaSummary[]>([])
  const [carregando, setCarregando] = useState(true)

  const termoDebounced = useDebounce(termo, 350)

  const buscar = useCallback(async (q: string) => {
    setCarregando(true)
    try {
      const res = q.trim().length >= 2
        ? await buscarLiturgias(q)
        : await getLiturgiasRecentes(20)
      setResultados(res)
    } catch { /* silencioso */ }
    finally { setCarregando(false) }
  }, [])

  useEffect(() => {
    buscar(chipAtivo ?? termoDebounced)
  }, [termoDebounced, chipAtivo, buscar])

  const limpar = () => {
    setTermo('')
    setChip(null)
  }

  const irParaData = () => {
    if (dataBusca) window.location.href = `/liturgia/${dataBusca}`
  }

  return (
    <>
      <NavBar />
      <main className="max-w-folheto mx-auto pb-8 animate-fade-in">

        {/* Cabeçalho */}
        <div className="header-vinho px-5 pt-6 pb-10 relative">
          <div
            className="absolute bottom-0 left-0 right-0 h-5 rounded-t-3xl"
            style={{ background: 'var(--pergaminho)' }}
            aria-hidden
          />
          <h1 className="font-liturgica text-white text-2xl mb-1">Buscar Leituras</h1>
          <p className="text-white/60 text-sm font-sans">Por data, santo ou tempo litúrgico</p>
        </div>

        <div className="px-5 pt-4 space-y-4">

          {/* Busca por data exata */}
          <div>
            <label className="block text-xs font-sans font-semibold text-[var(--muted)] mb-1 tracking-wide uppercase">
              Ir para uma data
            </label>
            <div className="flex gap-2">
              <input
                type="date"
                value={dataBusca}
                onChange={(e) => setData(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg border border-[var(--borda)] bg-white dark:bg-[var(--pergaminho-2)] text-[var(--marrom)] font-sans text-sm focus:outline-none focus:border-[var(--vinho)]"
              />
              <button
                onClick={irParaData}
                disabled={!dataBusca}
                className="btn-primario w-auto px-4 py-2 disabled:opacity-40"
              >
                Ver
              </button>
            </div>
          </div>

          {/* Busca por texto */}
          <div>
            <label className="block text-xs font-sans font-semibold text-[var(--muted)] mb-1 tracking-wide uppercase">
              Buscar por nome ou referência
            </label>
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2"
              style={{ background: 'white', border: '0.5px solid var(--borda)' }}
            >
              <Search size={16} className="text-[var(--muted)] flex-shrink-0" aria-hidden />
              <input
                type="search"
                value={termo}
                onChange={(e) => { setTermo(e.target.value); setChip(null) }}
                placeholder="Ex: Santo Antônio, Mt 5, Quaresma..."
                className="flex-1 bg-transparent text-[var(--marrom)] text-sm font-sans focus:outline-none placeholder:text-[var(--muted)]"
                aria-label="Campo de busca"
              />
              {(termo || chipAtivo) && (
                <button onClick={limpar} className="text-[var(--muted)] hover:text-[var(--vinho)]" aria-label="Limpar busca">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Chips de filtro */}
          <div className="flex gap-2 flex-wrap" role="list" aria-label="Filtros rápidos">
            {CHIPS.map(({ label, valor }) => (
              <button
                key={valor}
                role="listitem"
                onClick={() => { setChip((c) => c === valor ? null : valor); setTermo('') }}
                className="px-3 py-1 rounded-full text-xs font-sans border transition-colors"
                style={
                  chipAtivo === valor
                    ? { background: 'var(--vinho)', color: 'white', borderColor: 'var(--vinho)' }
                    : { background: 'white', color: 'var(--muted)', borderColor: 'var(--borda)' }
                }
                aria-pressed={chipAtivo === valor}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Resultados */}
          <div>
            <p className="text-xs font-sans text-[var(--muted)] mb-3">
              {carregando
                ? 'Buscando...'
                : `${resultados.length} liturgia${resultados.length !== 1 ? 's' : ''} encontrada${resultados.length !== 1 ? 's' : ''}`}
            </p>

            {carregando ? (
              <ul className="space-y-2 animate-pulse">
                {[1, 2, 3].map((i) => (
                  <li key={i} className="h-20 rounded-xl bg-[var(--borda)] opacity-30" />
                ))}
              </ul>
            ) : resultados.length === 0 ? (
              <div className="text-center py-8">
                <span className="text-4xl block mb-3" aria-hidden>📖</span>
                <p className="font-liturgica text-lg text-[var(--marrom)] mb-1">
                  Nenhuma liturgia encontrada
                </p>
                <p className="font-sans text-sm text-[var(--muted)]">
                  Tente outro termo ou data
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {resultados.map((l) => {
                  const { dia, mes } = formatarDiaMes(l.data)
                  const lCor = l.cor_liturgica as CorLiturgica | null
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
                              {l.tipo_celebracao === 'solenidade' && '★ '}
                              {[l.leitura1_ref, l.evangelho_ref].filter(Boolean).join(' · ')}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

        </div>
      </main>
    </>
  )
}
