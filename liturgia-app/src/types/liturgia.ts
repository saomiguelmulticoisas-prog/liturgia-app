// src/types/liturgia.ts

export type CorLiturgica = 'verde' | 'branco' | 'vermelho' | 'roxo' | 'rosa' | 'preto'

export type TipoCelebracao =
  | 'solenidade'
  | 'festa'
  | 'memoria_obrigatoria'
  | 'memoria_facultativa'
  | 'feria'

export interface Liturgia {
  id: string
  data: string                    // YYYY-MM-DD

  // Calendário
  tempo_liturgico:      string | null
  dia_semana_lit:       string | null
  cor_liturgica:        CorLiturgica | null
  celebracao:           string | null
  tipo_celebracao:      TipoCelebracao | null

  // Abertura
  antifona_entrada:     string | null
  oracao_coleta:        string | null

  // Leituras
  leitura1_ref:         string | null
  leitura1_texto:       string | null
  salmo_ref:            string | null
  salmo_resposta:       string | null
  salmo_texto:          string | null
  leitura2_ref:         string | null
  leitura2_texto:       string | null
  aleluia_versiculo:    string | null
  evangelho_ref:        string | null
  evangelho_texto:      string | null

  // Após o Evangelho
  reflexao:             string | null

  // Liturgia eucarística
  oracao_oferendas:     string | null
  antifona_comunhao:    string | null
  oracao_pos_comunhao:  string | null

  // Metadados
  observacoes:          string | null
  fonte_url:            string | null
  revisado:             boolean
  criado_em:            string
  atualizado_em:        string
}

export interface LiturgiaSummary {
  id: string
  data: string
  dia_semana_lit: string | null
  tempo_liturgico: string | null
  cor_liturgica: CorLiturgica | null
  celebracao: string | null
  tipo_celebracao: TipoCelebracao | null
  leitura1_ref: string | null
  evangelho_ref: string | null
}

// Labels e cores da interface
export const COR_CONFIG: Record<CorLiturgica, { label: string; hex: string; textHex: string }> = {
  verde:    { label: 'Verde',    hex: '#2D7A3A', textHex: '#1A4D24' },
  branco:   { label: 'Branco',   hex: '#D4C9A8', textHex: '#5C4F2E' },
  vermelho: { label: 'Vermelho', hex: '#8B1A1A', textHex: '#5A1010' },
  roxo:     { label: 'Roxo',     hex: '#4A2070', textHex: '#2E1348' },
  rosa:     { label: 'Rosa',     hex: '#C06080', textHex: '#7A3A50' },
  preto:    { label: 'Preto',    hex: '#2C2C2C', textHex: '#111111' },
}

export const TIPO_CONFIG: Record<TipoCelebracao, { label: string; rank: number }> = {
  solenidade:           { label: 'Solenidade',          rank: 1 },
  festa:                { label: 'Festa',                rank: 2 },
  memoria_obrigatoria:  { label: 'Memória Obrigatória', rank: 3 },
  memoria_facultativa:  { label: 'Memória Facultativa', rank: 4 },
  feria:                { label: 'Féria',                rank: 5 },
}
