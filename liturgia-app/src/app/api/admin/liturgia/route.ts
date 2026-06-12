// src/app/api/admin/liturgia/route.ts
import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

function getServiceClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_KEY
  if (!url || !key) {
    throw new Error('Variáveis SUPABASE_URL e SUPABASE_SERVICE_KEY não configuradas')
  }
  return createClient(url, key, { auth: { persistSession: false } })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    if (!body.data) {
      return NextResponse.json({ message: 'Campo "data" é obrigatório' }, { status: 400 })
    }

    const supabase = getServiceClient()

    // Remove campos vazios para não sobrescrever com null desnecessariamente
    const payload = Object.fromEntries(
      Object.entries(body).filter(([, v]) => v !== '' && v !== undefined)
    )
    payload.atualizado_em = new Date().toISOString()

    const { data, error } = await supabase
      .from('liturgias')
      .upsert(payload, { onConflict: 'data' })
      .select()
      .single()

    if (error) return NextResponse.json({ message: error.message }, { status: 500 })
    return NextResponse.json(data, { status: 201 })

  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}
