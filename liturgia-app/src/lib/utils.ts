// src/lib/utils.ts
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import type { Liturgia, CorLiturgica } from '@/types/liturgia'

dayjs.locale('pt-br')

// ─── Datas ────────────────────────────────────────────────────────────────────

export function formatarDataLonga(data: string): string {
  return dayjs(data).format('dddd, D [de] MMMM [de] YYYY')
}

export function formatarDataCurta(data: string): string {
  return dayjs(data).format('D [de] MMMM')
}

export function formatarDiaMes(data: string): { dia: string; mes: string } {
  const d = dayjs(data)
  return {
    dia: d.format('D'),
    mes: d.format('MMM').toUpperCase(),
  }
}

export function hojeISO(): string {
  return dayjs().format('YYYY-MM-DD')
}

export function isHoje(data: string): boolean {
  return data === hojeISO()
}

// ─── Capitalização ────────────────────────────────────────────────────────────

export function capitalize(str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// ─── Cor litúrgica ────────────────────────────────────────────────────────────

export const COR_DOT: Record<CorLiturgica, string> = {
  verde:    'bg-green-600',
  branco:   'bg-amber-100 border border-amber-300',
  vermelho: 'bg-red-800',
  roxo:     'bg-purple-800',
  rosa:     'bg-pink-400',
  preto:    'bg-gray-800',
}

export const COR_LABEL: Record<CorLiturgica, string> = {
  verde:    'Verde',
  branco:   'Branco',
  vermelho: 'Vermelho',
  roxo:     'Roxo',
  rosa:     'Rosa',
  preto:    'Preto',
}

// ─── Compartilhamento WhatsApp ─────────────────────────────────────────────────

export function gerarTextoWhatsApp(liturgia: Liturgia): string {
  const data = capitalize(formatarDataLonga(liturgia.data))
  const linhas: string[] = [
    `✝ *LITURGIA DO DIA — ${data.toUpperCase()}*`,
    '',
  ]

  if (liturgia.celebracao) linhas.push(`🌟 ${liturgia.celebracao}`)
  if (liturgia.tempo_liturgico) linhas.push(`📅 ${liturgia.tempo_liturgico}`)
  linhas.push('')

  if (liturgia.leitura1_ref) linhas.push(`📖 *1ª Leitura:* ${liturgia.leitura1_ref}`)
  if (liturgia.salmo_ref)    linhas.push(`🎵 *Salmo:* ${liturgia.salmo_ref}`)
  if (liturgia.leitura2_ref) linhas.push(`📖 *2ª Leitura:* ${liturgia.leitura2_ref}`)
  if (liturgia.evangelho_ref) linhas.push(`✝ *Evangelho:* ${liturgia.evangelho_ref}`)

  if (liturgia.evangelho_texto) {
    const trecho = liturgia.evangelho_texto.slice(0, 300).trim()
    linhas.push('', `_"${trecho}${trecho.length < liturgia.evangelho_texto.length ? '...' : ''}"_`)
  }

  linhas.push('', '— Liturgia Católica da Santa Missa')

  return linhas.join('\n')
}

export function abrirWhatsApp(texto: string): void {
  const url = `https://wa.me/?text=${encodeURIComponent(texto)}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

// ─── Notificações (PWA) ───────────────────────────────────────────────────────

export async function solicitarPermissaoNotificacao(): Promise<boolean> {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  const result = await Notification.requestPermission()
  return result === 'granted'
}

// ─── Tamanho de fonte ─────────────────────────────────────────────────────────

export type TamanhoFonte = 'normal' | 'grande' | 'muito-grande'

export const FONT_SIZE_CLASSES: Record<TamanhoFonte, string> = {
  'normal':       'text-leitura',
  'grande':       'text-xl',
  'muito-grande': 'text-2xl',
}

// ─── Modo escuro ──────────────────────────────────────────────────────────────

export function toggleDarkMode(): void {
  document.documentElement.classList.toggle('dark')
  const isDark = document.documentElement.classList.contains('dark')
  localStorage.setItem('liturgia_dark', isDark ? '1' : '0')
}

export function initDarkMode(): void {
  if (typeof window === 'undefined') return
  const saved = localStorage.getItem('liturgia_dark')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  if (saved === '1' || (saved === null && prefersDark)) {
    document.documentElement.classList.add('dark')
  }
}
