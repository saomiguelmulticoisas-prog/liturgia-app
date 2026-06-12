// src/lib/queries.ts
import { supabase } from './supabase'
import type { Liturgia, LiturgiaSummary } from '@/types/liturgia'

// ─── Leitura ─────────────────────────────────────────────────────────────────

export async function getLiturgiaPorData(data: string): Promise<Liturgia | null> {
  const { data: row, error } = await supabase
    .from('liturgias')
    .select('*')
    .eq('data', data)
    .maybeSingle()

  if (error) throw new Error(`Erro ao buscar liturgia: ${error.message}`)
  return row
}

export async function getLiturgiasRecentes(limite = 10): Promise<LiturgiaSummary[]> {
  const { data, error } = await supabase
    .from('liturgias')
    .select('id,data,dia_semana_lit,tempo_liturgico,cor_liturgica,celebracao,tipo_celebracao,leitura1_ref,evangelho_ref')
    .order('data', { ascending: false })
    .limit(limite)

  if (error) throw new Error(`Erro ao buscar liturgias: ${error.message}`)
  return (data ?? []) as LiturgiaSummary[]
}

export async function buscarLiturgias(termo: string): Promise<LiturgiaSummary[]> {
  const { data, error } = await supabase
    .from('liturgias')
    .select('id,data,dia_semana_lit,tempo_liturgico,cor_liturgica,celebracao,tipo_celebracao,leitura1_ref,evangelho_ref')
    .or(`celebracao.ilike.%${termo}%,tempo_liturgico.ilike.%${termo}%,evangelho_ref.ilike.%${termo}%,leitura1_ref.ilike.%${termo}%`)
    .order('data', { ascending: false })
    .limit(20)

  if (error) throw new Error(`Erro na busca: ${error.message}`)
  return (data ?? []) as LiturgiaSummary[]
}

export async function getLiturgiasDoMes(ano: number, mes: number): Promise<LiturgiaSummary[]> {
  const inicio = `${ano}-${String(mes).padStart(2, '0')}-01`
  const fim    = `${ano}-${String(mes).padStart(2, '0')}-31`

  const { data, error } = await supabase
    .from('liturgias')
    .select('id,data,dia_semana_lit,tempo_liturgico,cor_liturgica,celebracao,tipo_celebracao,leitura1_ref,evangelho_ref')
    .gte('data', inicio)
    .lte('data', fim)
    .order('data')

  if (error) throw new Error(`Erro ao buscar mês: ${error.message}`)
  return (data ?? []) as LiturgiaSummary[]
}

// ─── Favoritos (localStorage como fallback simples) ───────────────────────────

const FAVORITOS_KEY = 'liturgia_favoritos'

export function getFavoritos(): string[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(FAVORITOS_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function toggleFavorito(liturgiaId: string): boolean {
  const favs = getFavoritos()
  const idx = favs.indexOf(liturgiaId)
  if (idx === -1) {
    favs.push(liturgiaId)
    localStorage.setItem(FAVORITOS_KEY, JSON.stringify(favs))
    return true   // adicionado
  } else {
    favs.splice(idx, 1)
    localStorage.setItem(FAVORITOS_KEY, JSON.stringify(favs))
    return false  // removido
  }
}

export function isFavorito(liturgiaId: string): boolean {
  return getFavoritos().includes(liturgiaId)
}

// ─── Admin (usa service key via API Route) ────────────────────────────────────

export async function salvarLiturgiaAdmin(liturgia: Partial<Liturgia>): Promise<void> {
  const res = await fetch('/api/admin/liturgia', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(liturgia),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message ?? 'Erro ao salvar')
  }
}

export async function deletarLiturgia(id: string): Promise<void> {
  const res = await fetch(`/api/admin/liturgia/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Erro ao deletar')
}
