'use client'
// src/components/FolhetoLiturgico.tsx

import { useState, useCallback } from 'react'
import {
  Share2, Heart, Type, ChevronDown, ChevronUp, ExternalLink
} from 'lucide-react'
import type { Liturgia, CorLiturgica } from '@/types/liturgia'
import {
  capitalize, formatarDataLonga, COR_DOT, COR_LABEL,
  gerarTextoWhatsApp, abrirWhatsApp,
  type TamanhoFonte,
} from '@/lib/utils'
import { toggleFavorito, isFavorito } from '@/lib/queries'
import clsx from 'clsx'

// ─── Ornamento divisor (✦ ✦ ✦) ───────────────────────────────────────────────
function Ornamento() {
  return (
    <div className="ornamento" aria-hidden>
      ✦ ✦ ✦
    </div>
  )
}

// ─── Label de seção ───────────────────────────────────────────────────────────
function LabelSecao({ children }: { children: React.ReactNode }) {
  return <div className="label-secao">{children}</div>
}

// ─── Referência bíblica ───────────────────────────────────────────────────────
function Referencia({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-sans text-xs text-[var(--muted)] italic mb-2">{children}</p>
  )
}

// ─── Seção colapsável ─────────────────────────────────────────────────────────
function SecaoColapsavel({
  label,
  children,
  defaultOpen = true,
}: {
  label: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [aberta, setAberta] = useState(defaultOpen)
  return (
    <section className="secao-folheto">
      <button
        className="w-full flex items-center justify-between group"
        onClick={() => setAberta((p) => !p)}
        aria-expanded={aberta}
      >
        <LabelSecao>{label}</LabelSecao>
        <span className="text-[var(--muted)] group-hover:text-[var(--dourado)] transition-colors">
          {aberta ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </span>
      </button>
      {aberta && <div className="animate-fade-in">{children}</div>}
    </section>
  )
}

// ─── Props ────────────────────────────────────────────────────────────────────
interface Props {
  liturgia: Liturgia
  tamanhoFonte?: TamanhoFonte
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function FolhetoLiturgico({ liturgia, tamanhoFonte = 'normal' }: Props) {
  const [favoritado, setFavoritado] = useState(() => isFavorito(liturgia.id))
  const [tamanho, setTamanho]       = useState<TamanhoFonte>(tamanhoFonte)

  const tamanhoClass = {
    'normal':       '',
    'grande':       'grande',
    'muito-grande': 'muito-grande',
  }[tamanho]

  const cicloFonte = useCallback(() => {
    setTamanho((t) => ({ normal: 'grande', grande: 'muito-grande', 'muito-grande': 'normal' } as const)[t])
  }, [])

  const handleFavorito = () => {
    const novo = toggleFavorito(liturgia.id)
    setFavoritado(novo)
  }

  const handleCompartilhar = () => {
    const texto = gerarTextoWhatsApp(liturgia)
    if (navigator.share) {
      navigator.share({ title: 'Liturgia do dia', text: texto }).catch(() => {})
    } else {
      abrirWhatsApp(texto)
    }
  }

  const cor = liturgia.cor_liturgica as CorLiturgica | null

  return (
    <article className="animate-slide-up">
      {/* ── Cabeçalho do folheto ────────────────────────────────────────── */}
      <div className="header-vinho px-5 pt-6 pb-8 relative">
        {/* Corte inferior arredondado */}
        <div
          className="absolute bottom-0 left-0 right-0 h-5 rounded-t-3xl"
          style={{ background: 'var(--pergaminho)' }}
          aria-hidden
        />

        <div className="text-center mb-4">
          <span className="text-dourado-400 text-3xl block mb-2 select-none" aria-hidden>✝</span>
          <h1 className="font-liturgica text-white text-2xl leading-tight">
            {liturgia.celebracao
              ? liturgia.celebracao
              : liturgia.dia_semana_lit && liturgia.tempo_liturgico
              ? `${liturgia.dia_semana_lit} — ${liturgia.tempo_liturgico}`
              : 'Liturgia do Dia'}
          </h1>
          <p className="text-white/65 text-sm mt-1 font-sans">
            {capitalize(formatarDataLonga(liturgia.data))}
          </p>
        </div>

        {/* Cor litúrgica + tipo */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {cor && (
            <div className="flex items-center gap-1.5">
              <div
                className={clsx('w-3 h-3 rounded-full', COR_DOT[cor])}
                aria-hidden
              />
              <span className="text-white/75 text-xs font-sans">
                Cor {COR_LABEL[cor]}
              </span>
            </div>
          )}
          {liturgia.tipo_celebracao && liturgia.tipo_celebracao !== 'feria' && (
            <span className="badge-tipo">
              ★ {
                {
                  solenidade:          'Solenidade',
                  festa:               'Festa',
                  memoria_obrigatoria: 'Memória Obrigatória',
                  memoria_facultativa: 'Memória Facultativa',
                  feria:               '',
                }[liturgia.tipo_celebracao]
              }
            </span>
          )}
        </div>
      </div>

      {/* ── Barra de ações ──────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--borda)]">
        <span className="text-xs text-[var(--muted)] font-sans">Folheto litúrgico</span>
        <div className="flex items-center gap-1">
          <button
            onClick={cicloFonte}
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--vinho)] hover:bg-[var(--pergaminho-2)] transition-colors"
            title={`Tamanho da fonte: ${tamanho}`}
            aria-label="Alterar tamanho da fonte"
          >
            <Type size={16} />
          </button>
          <button
            onClick={handleFavorito}
            className={clsx(
              'p-2 rounded-lg transition-colors',
              favoritado
                ? 'text-[var(--vinho)]'
                : 'text-[var(--muted)] hover:text-[var(--vinho)] hover:bg-[var(--pergaminho-2)]',
            )}
            title={favoritado ? 'Remover dos salvos' : 'Salvar liturgia'}
            aria-label={favoritado ? 'Remover dos salvos' : 'Salvar liturgia'}
            aria-pressed={favoritado}
          >
            <Heart size={16} fill={favoritado ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={handleCompartilhar}
            className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--vinho)] hover:bg-[var(--pergaminho-2)] transition-colors"
            title="Compartilhar no WhatsApp"
            aria-label="Compartilhar no WhatsApp"
          >
            <Share2 size={16} />
          </button>
          {liturgia.fonte_url && (
            <a
              href={liturgia.fonte_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[var(--muted)] hover:text-[var(--vinho)] hover:bg-[var(--pergaminho-2)] transition-colors"
              title="Ver na fonte (CNBB)"
              aria-label="Ver fonte original na CNBB"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      {/* ── Conteúdo do folheto ─────────────────────────────────────────── */}
      <div className="px-5 pb-8">

        {/* Antífona de entrada */}
        {liturgia.antifona_entrada && (
          <SecaoColapsavel label="Antífona de entrada">
            <blockquote className="antifona">
              {liturgia.antifona_entrada}
            </blockquote>
          </SecaoColapsavel>
        )}

        {/* Oração do dia */}
        {liturgia.oracao_coleta && (
          <SecaoColapsavel label="Oração do dia">
            <p className={clsx('texto-leitura', tamanhoClass)}>
              {liturgia.oracao_coleta}
            </p>
          </SecaoColapsavel>
        )}

        <Ornamento />

        {/* 1ª Leitura */}
        {liturgia.leitura1_texto && (
          <SecaoColapsavel label="1ª Leitura">
            {liturgia.leitura1_ref && <Referencia>{liturgia.leitura1_ref}</Referencia>}
            <p className={clsx('texto-leitura whitespace-pre-line', tamanhoClass)}>
              {liturgia.leitura1_texto}
            </p>
          </SecaoColapsavel>
        )}

        {/* Salmo responsorial */}
        {liturgia.salmo_texto && (
          <SecaoColapsavel label="Salmo responsorial">
            {liturgia.salmo_ref && <Referencia>{liturgia.salmo_ref}</Referencia>}
            {liturgia.salmo_resposta && (
              <div className="mb-3">
                <p className="text-[0.65rem] font-sans font-semibold tracking-widest uppercase text-[var(--muted)] mb-1">
                  Resposta:
                </p>
                <p className="salmo-resposta">{liturgia.salmo_resposta}</p>
              </div>
            )}
            <div
              className={clsx('texto-leitura whitespace-pre-line', tamanhoClass)}
              dangerouslySetInnerHTML={{
                __html: (liturgia.salmo_texto || '').replace(
                  /\bR\.\b/g,
                  '<strong class="text-[var(--vinho)]">R.</strong>',
                ),
              }}
            />
          </SecaoColapsavel>
        )}

        {/* 2ª Leitura */}
        {liturgia.leitura2_texto && (
          <SecaoColapsavel label="2ª Leitura">
            {liturgia.leitura2_ref && <Referencia>{liturgia.leitura2_ref}</Referencia>}
            <p className={clsx('texto-leitura whitespace-pre-line', tamanhoClass)}>
              {liturgia.leitura2_texto}
            </p>
          </SecaoColapsavel>
        )}

        <Ornamento />

        {/* Aclamação ao Evangelho */}
        {liturgia.aleluia_versiculo && (
          <section className="secao-folheto">
            <LabelSecao>Aclamação ao Evangelho</LabelSecao>
            <div className="caixa-aleluia">
              <p className="font-liturgica text-[var(--dourado)] text-xl font-semibold tracking-widest mb-2">
                Aleluia, aleluia, aleluia!
              </p>
              <p className={clsx('texto-leitura italic', tamanhoClass)}>
                {liturgia.aleluia_versiculo}
              </p>
            </div>
          </section>
        )}

        {/* Evangelho */}
        {liturgia.evangelho_texto && (
          <SecaoColapsavel label="Evangelho">
            <div className="caixa-evangelho">
              <p className="font-sans text-xs font-semibold text-[var(--vinho)] mb-1">
                ✝ Proclamação do Evangelho segundo{' '}
                {liturgia.evangelho_ref?.split(' ')[0] ?? ''}
              </p>
              {liturgia.evangelho_ref && (
                <p className="font-sans text-xs text-[var(--muted)] italic mb-3">
                  {liturgia.evangelho_ref} — Glória a vós, Senhor!
                </p>
              )}
              <p className={clsx('texto-leitura whitespace-pre-line', tamanhoClass)}>
                {liturgia.evangelho_texto}
              </p>
            </div>
          </SecaoColapsavel>
        )}

        <Ornamento />

        {/* Reflexão / Homilia */}
        {liturgia.reflexao && (
          <SecaoColapsavel label="Reflexão do dia" defaultOpen={false}>
            <div className="caixa-reflexao">
              <p className={clsx('texto-leitura italic', tamanhoClass)}>
                {liturgia.reflexao}
              </p>
            </div>
          </SecaoColapsavel>
        )}

        {/* Oração sobre as oferendas */}
        {liturgia.oracao_oferendas && (
          <SecaoColapsavel label="Oração sobre as oferendas" defaultOpen={false}>
            <p className={clsx('texto-leitura', tamanhoClass)}>
              {liturgia.oracao_oferendas}
            </p>
          </SecaoColapsavel>
        )}

        {/* Antífona da comunhão */}
        {liturgia.antifona_comunhao && (
          <SecaoColapsavel label="Antífona da comunhão" defaultOpen={false}>
            <blockquote className="antifona">
              {liturgia.antifona_comunhao}
            </blockquote>
          </SecaoColapsavel>
        )}

        {/* Oração depois da comunhão */}
        {liturgia.oracao_pos_comunhao && (
          <SecaoColapsavel label="Oração depois da comunhão" defaultOpen={false}>
            <p className={clsx('texto-leitura', tamanhoClass)}>
              {liturgia.oracao_pos_comunhao}
            </p>
          </SecaoColapsavel>
        )}

        {/* Assinatura do folheto */}
        <div className="mt-10 pt-6 border-t border-[var(--borda)] text-center">
          <span className="text-[var(--dourado)] text-2xl block mb-1 select-none" aria-hidden>✝</span>
          <p className="font-liturgica text-[var(--muted)] text-sm italic">
            Liturgia Católica da Santa Missa
          </p>
          {liturgia.observacoes && (
            <p className="font-sans text-xs text-[var(--muted)] mt-2">{liturgia.observacoes}</p>
          )}
        </div>

      </div>
    </article>
  )
}
