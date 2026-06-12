'use client'
// src/app/liturgia/[data]/page.tsx

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import NavBar from '@/components/NavBar'
import FolhetoLiturgico from '@/components/FolhetoLiturgico'
import { getLiturgiaPorData } from '@/lib/queries'
import type { Liturgia } from '@/types/liturgia'
import Link from 'next/link'

export default function PaginaLiturgia() {
  const params   = useParams()
  const router   = useRouter()
  const data     = params.data as string

  const [liturgia, setLiturgia] = useState<Liturgia | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    if (!data) return
    setCarregando(true)
    getLiturgiaPorData(data)
      .then((l) => {
        setLiturgia(l)
        if (!l) setErro('Liturgia não encontrada para esta data.')
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [data])

  return (
    <>
      <NavBar />
      <main className="max-w-folheto mx-auto pb-8">

        {/* Voltar */}
        <div className="px-4 pt-4 pb-1">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--vinho)] transition-colors"
          >
            <ArrowLeft size={15} />
            Voltar
          </button>
        </div>

        {carregando && (
          <div className="px-5 space-y-4 animate-pulse mt-4">
            <div className="h-48 rounded-xl bg-[var(--vinho)] opacity-20" />
            <div className="h-6 rounded bg-[var(--borda)] opacity-40 w-3/4" />
            <div className="h-4 rounded bg-[var(--borda)] opacity-30 w-full" />
            <div className="h-4 rounded bg-[var(--borda)] opacity-30 w-5/6" />
          </div>
        )}

        {erro && !carregando && (
          <div className="px-5 mt-8 text-center">
            <span className="text-4xl block mb-3" aria-hidden>📖</span>
            <h2 className="font-liturgica text-xl text-[var(--marrom)] mb-2">
              Leituras não disponíveis
            </h2>
            <p className="font-sans text-sm text-[var(--muted)] mb-6">{erro}</p>
            <Link href="/admin" className="btn-primario mb-3">
              Cadastrar esta liturgia
            </Link>
            <Link href="/" className="btn-secundario">
              Voltar ao início
            </Link>
          </div>
        )}

        {!carregando && liturgia && (
          <FolhetoLiturgico liturgia={liturgia} />
        )}
      </main>
    </>
  )
}
