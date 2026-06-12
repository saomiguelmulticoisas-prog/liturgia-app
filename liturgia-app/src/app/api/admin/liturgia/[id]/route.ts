// src/app/api/admin/liturgia/[id]/route.ts
import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

function getServiceClient() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_KEY
  return createClient(url!, key!, { auth: { persistSession: false } })
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = getServiceClient()
    const { error } = await supabase.from('liturgias').delete().eq('id', params.id)
    if (error) return NextResponse.json({ message: error.message }, { status: 500 })
    return NextResponse.json({ ok: true })
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}
