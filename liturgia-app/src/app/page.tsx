'use client'
// src/app/page.tsx — Tela inicial

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BookOpen, CalendarSearch, Bell, Share2, Heart, ExternalLink } from 'lucide-react'
import NavBar from '@/components/NavBar'
import { getLiturgiaPorData, getLiturgiasRecentes } from '@/lib/queries'
import { capitalize, formatarDataLonga, formatarDiaMes, hojeISO, COR_DOT, COR_LABEL } from '@/lib/utils'
import type { Liturgia, LiturgiaSummary, CorLiturgica } from '@/types/liturgia'

export default function Home() {
  const [liturgiaHoje, setLiturgiaHoje] = useState<Liturgia | null>(null)
  const [recentes, setRecentes]         = useState<LiturgiaSummary[]>([])
  const [carregando, setCarregando]     = useState(true)
  const hoje = hojeISO()

  useEffect(() => {
    async function carregar() {
      try {
        const [lhoje, lrecentes] = await Promise.all([
          getLiturgiaPorData(hoje),
          getLiturgiasRecentes(5),
        ])
        setLiturgiaHoje(lhoje)
        setRecentes(lrecentes)
      } catch (e) {
        console.error(e)
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [hoje])

  const cor = liturgiaHoje?.cor_liturgica as CorLiturgica | null

  return (
    <>
      <NavBar />
      <main className="max-w-folheto mx-auto pb-8 animate-fade-in">

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <div className="header-vinho px-5 pt-8 pb-12 relative">
          <div
            className="absolute bottom-0 left-0 right-0 h-6 rounded-t-3xl"
            style={{ background: 'var(--pergaminho)' }}
            aria-hidden
          />
          <div className="text-center">
            <span className="text-4xl block mb-3 select-none" style={{ color: '#C9A227' }} aria-hidden>✝</span>
            <h1 className="font-liturgica text-white text-3xl leading-snug">
              Liturgia Católica<br />da Santa Missa
            </h1>
            <p className="text-white/60 text-sm mt-2 font-sans">
              Folheto litúrgico digital
            </p>
          </div>
        </div>

        <div className="px-5 pt-2">

          {/* ── Card principal: hoje ──────────────────────────────────── */}
          <div
            className="rounded-xl border border-[var(--borda)] bg-white dark:bg-[var(--pergaminho-2)] p-5 mb-4"
            style={{ marginTop: '-0.5rem' }}
          >
            {/* Data */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold font-sans mb-4"
              style={{ background: 'var(--dourado-pale)', color: 'var(--dourado)', border: '0.5px solid var(--dourado-claro)' }}
            >
              <span aria-hidden>📅</span>
              {capitalize(formatarDataLonga(hoje))}
            </div>

            {carregando ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-6 bg-[var(--borda)] rounded w-3/4 opacity-40" />
                <div className="h-4 bg-[var(--borda)] rounded w-1/2 opacity-30" />
              </div>
            ) : liturgiaHoje ? (
              <>
                <h2 className="font-liturgica text-xl text-[var(--marrom)] leading-snug mb-3">
                  {liturgiaHoje.celebracao
                    ? liturgiaHoje.celebracao
                    : liturgiaHoje.dia_semana_lit && liturgiaHoje.tempo_liturgico
                    ? `${liturgiaHoje.dia_semana_lit} da ${liturgiaHoje.tempo_liturgico}`
                    : 'Liturgia do dia'}
                </h2>

                {cor && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${COR_DOT[cor]}`} aria-hidden />
                    <span className="text-xs text-[var(--muted)] font-sans">
                      Cor litúrgica: {COR_LABEL[cor]}
                    </span>
                  </div>
                )}

                {liturgiaHoje.tipo_celebracao && liturgiaHoje.tipo_celebracao !== 'feria' && (
                  <div
                    className="flex items-center gap-2 rounded px-3 py-2 text-sm font-liturgica italic mb-4"
                    style={{
                      background: 'rgba(107,31,42,0.07)',
                      borderLeft: '3px solid var(--vinho)',
                      color: 'var(--vinho)',
                    }}
                  >
                    ★{' '}
                    {{
                      solenidade:          'Solenidade',
                      festa:               'Festa',
                      memoria_obrigatoria: 'Memória Obrigatória',
                      memoria_facultativa: 'Memória Facultativa',
                      feria:               '',
                    }[liturgiaHoje.tipo_celebracao]}
                    {liturgiaHoje.celebracao ? ` — ${liturgiaHoje.celebracao}` : ''}
                  </div>
                )}

                <Link href={`/liturgia/${hoje}`} className="btn-primario mb-3">
                  <BookOpen size={17} />
                  Ver leituras de hoje
                </Link>
              </>
            ) : (
              <div className="text-center py-4">
                <p className="font-liturgica text-[var(--muted)] text-lg mb-4">
                  As leituras de hoje ainda não foram cadastradas.
                </p>
                <Link href="/admin" className="btn-secundario">
                  Cadastrar leituras
                </Link>
              </div>
            )}

            <Link href="/buscar" className="btn-secundario">
              <CalendarSearch size={16} />
              Escolher outra data
            </Link>
          </div>

          {/* ── Ações rápidas ─────────────────────────────────────────── */}
          <div className="grid grid-cols-4 gap-2 mb-6">
            {[
              { icon: '🔔', label: 'Notificações', href: '#notif' },
              { icon: '❤️', label: 'Salvos',       href: '/salvos' },
              { icon: '💬', label: 'Compartilhar', href: '#share' },
              { icon: '⚙️', label: 'Admin',        href: '/admin' },
            ].map(({ icon, label, href }) => (
              <Link
                key={label}
                href={href}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-[var(--borda)] bg-white dark:bg-[var(--pergaminho-2)] hover:border-[var(--dourado)] hover:bg-[var(--dourado-pale)] transition-colors"
              >
                <span className="text-xl" aria-hidden>{icon}</span>
                <span className="text-[0.65rem] font-sans text-[var(--muted)] text-center leading-tight">
                  {label}
                </span>
              </Link>
            ))}
          </div>

          {/* ── Liturgias recentes ─────────────────────────────────────── */}
          {recentes.length > 0 && (
            <>
              <h2 className="font-sans text-xs font-semibold tracking-widest uppercase text-[var(--muted)] mb-3">
                Leituras recentes
              </h2>
              <ul className="space-y-2">
                {recentes.map((l) => {
                  const { dia, mes } = formatarDiaMes(l.data)
                  const lCor = l.cor_liturgica as CorLiturgica | null
                  return (
                    <li key={l.id}>
                      <Link href={`/liturgia/${l.data}`} className="card-liturgia flex gap-3 items-center">
                        {/* Data */}
                        <div className="flex flex-col items-center min-w-[40px]">
                          <span className="font-liturgica text-2xl text-[var(--vinho)] leading-none">
                            {dia}
                          </span>
                          <span className="font-sans text-[0.6rem] text-[var(--muted)] uppercase tracking-wide">
                            {mes}
                          </span>
                        </div>
                        <div
                          className="w-px self-stretch"
                          style={{ background: 'var(--borda)' }}
                          aria-hidden
                        />
                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="font-sans text-sm font-medium text-[var(--marrom)] truncate">
                            {l.celebracao ?? `${l.dia_semana_lit ?? ''} — ${l.tempo_liturgico ?? ''}`}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            {lCor && (
                              <div className={`w-2 h-2 rounded-full ${COR_DOT[lCor]}`} aria-hidden />
                            )}
                            <p className="font-sans text-xs text-[var(--muted)] truncate">
                              {[l.leitura1_ref, l.evangelho_ref].filter(Boolean).join(' · ')}
                            </p>
                          </div>
                        </div>
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-3">
                <Link href="/buscar" className="btn-secundario">
                  Ver todas as leituras
                </Link>
              </div>
            </>
          )}

        </div>
      </main>
    </>
  )
}
