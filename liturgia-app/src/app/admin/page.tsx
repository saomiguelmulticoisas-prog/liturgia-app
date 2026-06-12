'use client'
// src/app/admin/page.tsx — Painel administrativo

import { useState, useEffect } from 'react'
import { Save, Trash2, Edit2, Plus, ChevronDown, ChevronUp, Shield } from 'lucide-react'
import NavBar from '@/components/NavBar'
import { salvarLiturgiaAdmin, getLiturgiasRecentes, deletarLiturgia } from '@/lib/queries'
import { formatarDiaMes } from '@/lib/utils'
import type { LiturgiaSummary } from '@/types/liturgia'

const VAZIO = {
  data: '', tempo_liturgico: '', dia_semana_lit: '', cor_liturgica: 'verde',
  celebracao: '', tipo_celebracao: 'feria',
  antifona_entrada: '', oracao_coleta: '',
  leitura1_ref: '', leitura1_texto: '',
  salmo_ref: '', salmo_resposta: '', salmo_texto: '',
  leitura2_ref: '', leitura2_texto: '',
  aleluia_versiculo: '', evangelho_ref: '', evangelho_texto: '',
  reflexao: '', oracao_oferendas: '', antifona_comunhao: '', oracao_pos_comunhao: '',
  observacoes: '',
}

type CamposForm = typeof VAZIO

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-sans font-semibold text-[var(--muted)] mb-1 tracking-wide uppercase">
      {children}
    </label>
  )
}

function Input({ name, value, onChange, placeholder, type = 'text' }: {
  name: string; value: string; onChange: (n: string, v: string) => void
  placeholder?: string; type?: string
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 rounded-lg border border-[var(--borda)] bg-white dark:bg-[var(--pergaminho-2)] text-[var(--marrom)] font-sans text-sm focus:outline-none focus:border-[var(--vinho)]"
    />
  )
}

function Textarea({ name, value, onChange, placeholder, rows = 4 }: {
  name: string; value: string; onChange: (n: string, v: string) => void
  placeholder?: string; rows?: number
}) {
  return (
    <textarea
      rows={rows}
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 rounded-lg border border-[var(--borda)] bg-white dark:bg-[var(--pergaminho-2)] text-[var(--marrom)] font-liturgica text-base focus:outline-none focus:border-[var(--vinho)] resize-y"
    />
  )
}

function Select({ name, value, onChange, options }: {
  name: string; value: string; onChange: (n: string, v: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(name, e.target.value)}
      className="w-full px-3 py-2 rounded-lg border border-[var(--borda)] bg-white dark:bg-[var(--pergaminho-2)] text-[var(--marrom)] font-sans text-sm focus:outline-none focus:border-[var(--vinho)]"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  )
}

function SecaoForm({ titulo, children, defaultOpen = true }: {
  titulo: string; children: React.ReactNode; defaultOpen?: boolean
}) {
  const [aberta, setAberta] = useState(defaultOpen)
  return (
    <div className="border border-[var(--borda)] rounded-xl overflow-hidden mb-4">
      <button
        type="button"
        onClick={() => setAberta((p) => !p)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[var(--dourado-pale)] text-left"
        aria-expanded={aberta}
      >
        <span className="font-sans text-xs font-semibold tracking-widest uppercase text-[var(--dourado)]">
          {titulo}
        </span>
        {aberta ? <ChevronUp size={14} className="text-[var(--dourado)]" /> : <ChevronDown size={14} className="text-[var(--dourado)]" />}
      </button>
      {aberta && (
        <div className="p-4 space-y-4 bg-white dark:bg-[var(--pergaminho-2)]">
          {children}
        </div>
      )}
    </div>
  )
}

export default function PaginaAdmin() {
  const [aba, setAba]           = useState<'form' | 'lista'>('form')
  const [form, setForm]         = useState<CamposForm>(VAZIO)
  const [salvando, setSalvando] = useState(false)
  const [msg, setMsg]           = useState<{ tipo: 'ok' | 'erro'; texto: string } | null>(null)
  const [lista, setLista]       = useState<LiturgiaSummary[]>([])
  const [carregandoLista, setCarregandoLista] = useState(false)

  const set = (name: string, value: string) =>
    setForm((f) => ({ ...f, [name]: value }))

  const carregarLista = async () => {
    setCarregandoLista(true)
    try {
      const data = await getLiturgiasRecentes(30)
      setLista(data)
    } catch { /* silencioso */ }
    finally { setCarregandoLista(false) }
  }

  useEffect(() => {
    if (aba === 'lista') carregarLista()
  }, [aba])

  const salvar = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.data) { setMsg({ tipo: 'erro', texto: 'A data é obrigatória.' }); return }
    setSalvando(true)
    setMsg(null)
    try {
      await salvarLiturgiaAdmin(form as any)
      setMsg({ tipo: 'ok', texto: `Liturgia de ${form.data} salva com sucesso! ✝` })
      setForm(VAZIO)
    } catch (err: any) {
      setMsg({ tipo: 'erro', texto: err.message })
    } finally {
      setSalvando(false)
    }
  }

  const excluir = async (id: string, data: string) => {
    if (!confirm(`Excluir a liturgia de ${data}?`)) return
    try {
      await deletarLiturgia(id)
      setLista((l) => l.filter((x) => x.id !== id))
    } catch (err: any) {
      alert(err.message)
    }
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
          <div className="flex items-center gap-2 mb-1">
            <Shield size={18} className="text-[var(--dourado-claro)]" aria-hidden />
            <h1 className="font-liturgica text-white text-2xl">Painel Administrativo</h1>
          </div>
          <p className="text-white/60 text-sm font-sans">Cadastro e gestão de leituras litúrgicas</p>
        </div>

        <div className="px-5 pt-4">

          {/* Abas */}
          <div className="flex border-b border-[var(--borda)] mb-5">
            {(['form', 'lista'] as const).map((a) => (
              <button
                key={a}
                onClick={() => setAba(a)}
                className="pb-2 px-4 text-sm font-sans transition-colors border-b-2"
                style={
                  aba === a
                    ? { color: 'var(--vinho)', borderColor: 'var(--vinho)', fontWeight: 500 }
                    : { color: 'var(--muted)', borderColor: 'transparent' }
                }
              >
                {a === 'form' ? '+ Cadastrar' : '≡ Gerenciar'}
              </button>
            ))}
          </div>

          {/* ── Formulário ─────────────────────────────────────────────── */}
          {aba === 'form' && (
            <form onSubmit={salvar} className="space-y-0">
              <SecaoForm titulo="Informações do dia">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Data *</Label>
                    <Input name="data" type="date" value={form.data} onChange={set} />
                  </div>
                  <div>
                    <Label>Cor litúrgica</Label>
                    <Select
                      name="cor_liturgica"
                      value={form.cor_liturgica}
                      onChange={set}
                      options={[
                        { value: 'verde',    label: '🟢 Verde' },
                        { value: 'branco',   label: '⚪ Branco' },
                        { value: 'vermelho', label: '🔴 Vermelho' },
                        { value: 'roxo',     label: '🟣 Roxo' },
                        { value: 'rosa',     label: '🩷 Rosa' },
                        { value: 'preto',    label: '⚫ Preto' },
                      ]}
                    />
                  </div>
                </div>
                <div>
                  <Label>Dia litúrgico / Tempo litúrgico</Label>
                  <Input name="tempo_liturgico" value={form.tempo_liturgico} onChange={set}
                    placeholder="Ex: 10ª Semana do Tempo Comum" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Dia da semana</Label>
                    <Select name="dia_semana_lit" value={form.dia_semana_lit} onChange={set}
                      options={[
                        { value: '', label: '—' },
                        { value: 'Domingo', label: 'Domingo' },
                        { value: 'Segunda-feira', label: 'Segunda-feira' },
                        { value: 'Terça-feira', label: 'Terça-feira' },
                        { value: 'Quarta-feira', label: 'Quarta-feira' },
                        { value: 'Quinta-feira', label: 'Quinta-feira' },
                        { value: 'Sexta-feira', label: 'Sexta-feira' },
                        { value: 'Sábado', label: 'Sábado' },
                      ]} />
                  </div>
                  <div>
                    <Label>Tipo</Label>
                    <Select name="tipo_celebracao" value={form.tipo_celebracao} onChange={set}
                      options={[
                        { value: 'feria',                label: 'Féria' },
                        { value: 'memoria_facultativa',  label: 'Memória Facultativa' },
                        { value: 'memoria_obrigatoria',  label: 'Memória Obrigatória' },
                        { value: 'festa',                label: 'Festa' },
                        { value: 'solenidade',           label: 'Solenidade' },
                      ]} />
                  </div>
                </div>
                <div>
                  <Label>Nome da celebração</Label>
                  <Input name="celebracao" value={form.celebracao} onChange={set}
                    placeholder="Ex: Santo Antônio de Pádua, presbítero e doutor" />
                </div>
              </SecaoForm>

              <SecaoForm titulo="Abertura da missa">
                <div>
                  <Label>Antífona de entrada</Label>
                  <Textarea name="antifona_entrada" value={form.antifona_entrada} onChange={set}
                    placeholder="Texto da antífona de entrada..." rows={2} />
                </div>
                <div>
                  <Label>Oração do dia (Coleta)</Label>
                  <Textarea name="oracao_coleta" value={form.oracao_coleta} onChange={set}
                    placeholder="Texto da oração coleta..." rows={3} />
                </div>
              </SecaoForm>

              <SecaoForm titulo="1ª Leitura">
                <div>
                  <Label>Referência</Label>
                  <Input name="leitura1_ref" value={form.leitura1_ref} onChange={set}
                    placeholder="Ex: 1Cor 15, 1-8" />
                </div>
                <div>
                  <Label>Texto</Label>
                  <Textarea name="leitura1_texto" value={form.leitura1_texto} onChange={set}
                    placeholder="Texto completo da primeira leitura..." rows={6} />
                </div>
              </SecaoForm>

              <SecaoForm titulo="Salmo responsorial">
                <div>
                  <Label>Referência</Label>
                  <Input name="salmo_ref" value={form.salmo_ref} onChange={set}
                    placeholder="Ex: Sl 18 (19), 2-3.4-5" />
                </div>
                <div>
                  <Label>Resposta (refrão)</Label>
                  <Input name="salmo_resposta" value={form.salmo_resposta} onChange={set}
                    placeholder="Texto do refrão..." />
                </div>
                <div>
                  <Label>Estrofes (use R. para marcar o refrão)</Label>
                  <Textarea name="salmo_texto" value={form.salmo_texto} onChange={set}
                    placeholder="Texto das estrofes. Use R. para indicar o refrão." rows={5} />
                </div>
              </SecaoForm>

              <SecaoForm titulo="2ª Leitura (domingos e solenidades)" defaultOpen={false}>
                <div>
                  <Label>Referência (deixe vazio se não houver)</Label>
                  <Input name="leitura2_ref" value={form.leitura2_ref} onChange={set}
                    placeholder="Ex: Rm 5, 6-11" />
                </div>
                <div>
                  <Label>Texto</Label>
                  <Textarea name="leitura2_texto" value={form.leitura2_texto} onChange={set}
                    placeholder="Texto da segunda leitura..." rows={5} />
                </div>
              </SecaoForm>

              <SecaoForm titulo="Aclamação ao Evangelho">
                <div>
                  <Label>Versículo do Aleluia</Label>
                  <Input name="aleluia_versiculo" value={form.aleluia_versiculo} onChange={set}
                    placeholder="Ex: Ide pelo mundo inteiro e proclamai... (Mc 16,15)" />
                </div>
              </SecaoForm>

              <SecaoForm titulo="Evangelho">
                <div>
                  <Label>Referência</Label>
                  <Input name="evangelho_ref" value={form.evangelho_ref} onChange={set}
                    placeholder="Ex: Mt 5, 13-19" />
                </div>
                <div>
                  <Label>Texto</Label>
                  <Textarea name="evangelho_texto" value={form.evangelho_texto} onChange={set}
                    placeholder="Texto completo do Evangelho..." rows={8} />
                </div>
              </SecaoForm>

              <SecaoForm titulo="Reflexão e orações" defaultOpen={false}>
                <div>
                  <Label>Reflexão / Homilia (opcional)</Label>
                  <Textarea name="reflexao" value={form.reflexao} onChange={set}
                    placeholder="Texto de reflexão..." rows={4} />
                </div>
                <div>
                  <Label>Oração sobre as oferendas</Label>
                  <Textarea name="oracao_oferendas" value={form.oracao_oferendas} onChange={set} rows={3} />
                </div>
                <div>
                  <Label>Antífona da comunhão</Label>
                  <Textarea name="antifona_comunhao" value={form.antifona_comunhao} onChange={set} rows={2} />
                </div>
                <div>
                  <Label>Oração depois da comunhão</Label>
                  <Textarea name="oracao_pos_comunhao" value={form.oracao_pos_comunhao} onChange={set} rows={3} />
                </div>
                <div>
                  <Label>Observações</Label>
                  <Input name="observacoes" value={form.observacoes} onChange={set}
                    placeholder="Notas adicionais..." />
                </div>
              </SecaoForm>

              {msg && (
                <div
                  className="rounded-lg px-4 py-3 text-sm font-sans mb-4"
                  style={
                    msg.tipo === 'ok'
                      ? { background: '#EAF3DE', color: '#27500A', border: '0.5px solid #C0DD97' }
                      : { background: '#FCEBEB', color: '#791F1F', border: '0.5px solid #F7C1C1' }
                  }
                  role="alert"
                >
                  {msg.texto}
                </div>
              )}

              <button type="submit" disabled={salvando} className="btn-primario">
                <Save size={16} />
                {salvando ? 'Salvando...' : 'Salvar liturgia'}
              </button>
            </form>
          )}

          {/* ── Lista ─────────────────────────────────────────────────── */}
          {aba === 'lista' && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-sans text-[var(--muted)]">
                  {lista.length} liturgia{lista.length !== 1 ? 's' : ''} cadastrada{lista.length !== 1 ? 's' : ''}
                </p>
                <button
                  onClick={() => setAba('form')}
                  className="flex items-center gap-1 text-xs font-sans text-[var(--vinho)] hover:underline"
                >
                  <Plus size={13} /> Cadastrar nova
                </button>
              </div>

              {carregandoLista ? (
                <ul className="space-y-2 animate-pulse">
                  {[1, 2, 3].map((i) => (
                    <li key={i} className="h-16 rounded-xl bg-[var(--borda)] opacity-30" />
                  ))}
                </ul>
              ) : lista.length === 0 ? (
                <div className="text-center py-8">
                  <p className="font-liturgica text-lg text-[var(--muted)]">Nenhuma liturgia cadastrada</p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {lista.map((l) => {
                    const { dia, mes } = formatarDiaMes(l.data)
                    return (
                      <li
                        key={l.id}
                        className="flex items-center gap-3 p-3 rounded-xl border border-[var(--borda)] bg-white dark:bg-[var(--pergaminho-2)]"
                      >
                        <div className="flex flex-col items-center min-w-[36px]">
                          <span className="font-liturgica text-xl text-[var(--vinho)] leading-none">{dia}</span>
                          <span className="font-sans text-[0.55rem] text-[var(--muted)] uppercase">{mes}</span>
                        </div>
                        <div className="w-px self-stretch" style={{ background: 'var(--borda)' }} aria-hidden />
                        <div className="flex-1 min-w-0">
                          <p className="font-sans text-sm text-[var(--marrom)] truncate">
                            {l.celebracao ?? l.tempo_liturgico ?? l.data}
                          </p>
                          <p className="font-sans text-xs text-[var(--muted)]">
                            {l.data} · {l.cor_liturgica ?? '—'}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <button
                            className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--vinho)] hover:bg-[var(--pergaminho-2)] transition-colors"
                            title="Editar"
                            aria-label={`Editar liturgia de ${l.data}`}
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => excluir(l.id, l.data)}
                            className="p-1.5 rounded-lg text-[var(--muted)] hover:text-red-600 hover:bg-red-50 transition-colors"
                            title="Excluir"
                            aria-label={`Excluir liturgia de ${l.data}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )}

        </div>
      </main>
    </>
  )
}
