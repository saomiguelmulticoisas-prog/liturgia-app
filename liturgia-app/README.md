# ⛪ Liturgia Católica da Santa Missa — Frontend Next.js

Aplicativo web responsivo (PWA) para acompanhar as leituras diárias da Santa Missa em formato de folheto litúrgico digital.

---

## Telas

| Rota | Descrição |
|------|-----------|
| `/` | Tela inicial — liturgia de hoje + atalhos |
| `/liturgia/[YYYY-MM-DD]` | Folheto completo de um dia específico |
| `/buscar` | Busca por texto, data ou filtros |
| `/salvos` | Liturgias favoritadas |
| `/admin` | Painel administrativo (cadastro e gestão) |

---

## Instalação

```bash
cd liturgia-app
npm install
cp .env.local.example .env.local
# Preencha o .env.local com suas chaves do Supabase
npm run dev
```

Acesse `http://localhost:3000`

---

## Deploy (Vercel — gratuito)

```bash
# Instale o CLI
npm i -g vercel

# Deploy
vercel

# Configure as variáveis de ambiente no painel da Vercel:
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY
# SUPABASE_URL
# SUPABASE_SERVICE_KEY
```

Ou conecte o repositório GitHub diretamente no painel da Vercel para deploy automático.

---

## Estrutura

```
src/
├── app/
│   ├── layout.tsx              ← Layout raiz (meta, fontes, dark mode)
│   ├── globals.css             ← Paleta litúrgica, tipografia, classes utilitárias
│   ├── page.tsx                ← Tela inicial
│   ├── liturgia/[data]/
│   │   └── page.tsx            ← Folheto do dia
│   ├── buscar/page.tsx         ← Busca
│   ├── salvos/page.tsx         ← Favoritos
│   ├── admin/page.tsx          ← Painel admin
│   └── api/admin/liturgia/
│       ├── route.ts            ← POST: salvar liturgia
│       └── [id]/route.ts       ← DELETE: excluir liturgia
├── components/
│   ├── NavBar.tsx              ← Navegação (topo desktop + bottom bar mobile)
│   └── FolhetoLiturgico.tsx    ← Folheto completo com todas as seções
├── lib/
│   ├── supabase.ts             ← Cliente Supabase
│   ├── queries.ts              ← CRUD e favoritos
│   └── utils.ts                ← Formatação, WhatsApp, dark mode
└── types/
    └── liturgia.ts             ← Tipos TypeScript + configurações de cor/tipo
```

---

## Funcionalidades

- ✅ Folheto litúrgico completo (antífona, leituras, salmo, evangelho, orações)
- ✅ Navegação por data
- ✅ Busca por texto, santo ou tempo litúrgico
- ✅ Filtros rápidos (chips)
- ✅ Favoritar liturgias (salvo no localStorage)
- ✅ Compartilhar via WhatsApp (ou Web Share API no mobile)
- ✅ Tamanho de fonte ajustável (normal → grande → muito grande)
- ✅ Modo escuro (respeita preferência do sistema)
- ✅ Seções colapsáveis no folheto
- ✅ Painel administrativo com formulário completo
- ✅ Design responsivo — mobile first
- ✅ PWA (instalável na tela inicial do celular)

---

## Paleta de cores

| Nome | Hex | Uso |
|------|-----|-----|
| Vinho | `#6B1F2A` | Cabeçalhos, destaques litúrgicos |
| Dourado | `#8B6914` | Labels de seção, ornamentos |
| Pergaminho | `#FAF7F0` | Fundo principal |
| Marrom | `#2C1810` | Texto principal |

Tipografia: **Cormorant Garamond** (textos sagrados) + **Inter** (UI)
