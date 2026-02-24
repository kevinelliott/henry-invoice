import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const limit = parseInt(searchParams.get('limit') || '20')

  // Demo data — real impl queries Supabase with auth
  const invoices = [
    { id: 'inv_001', invoice_number: 'INV-0042', client_name: 'TechStartup Inc.', client_email: 'billing@techstartup.io', amount: 3300, currency: 'USD', status: 'unpaid', due_date: '2026-03-09', created_at: '2026-02-23T00:00:00Z', public_url: 'https://henry-invoice.vercel.app/i/tok_abc123' },
    { id: 'inv_002', invoice_number: 'INV-0041', client_name: 'DesignCo LLC', client_email: 'pay@designco.com', amount: 1200, currency: 'USD', status: 'paid', due_date: '2026-02-28', created_at: '2026-02-14T00:00:00Z', public_url: 'https://henry-invoice.vercel.app/i/tok_def456' },
    { id: 'inv_003', invoice_number: 'INV-0040', client_name: 'Freelance Labs', client_email: 'accounts@freelancelabs.io', amount: 2400, currency: 'USD', status: 'paid', due_date: '2026-02-20', created_at: '2026-02-06T00:00:00Z', public_url: 'https://henry-invoice.vercel.app/i/tok_ghi789' },
  ]

  const filtered = status ? invoices.filter(i => i.status === status) : invoices

  return NextResponse.json({
    invoices: filtered.slice(0, limit),
    total: filtered.length,
    limit,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { client_name, client_email, due_date, currency = 'USD', line_items, notes, recurring_interval } = body

  if (!client_name || !client_email || !due_date || !line_items?.length) {
    return NextResponse.json({ error: 'client_name, client_email, due_date, and line_items are required' }, { status: 400 })
  }

  const total = line_items.reduce((sum: number, item: { quantity: number; unit_price: number }) => sum + (item.quantity * item.unit_price), 0)
  const token = `tok_${Math.random().toString(36).slice(2, 10)}`
  const invoiceNumber = `INV-${String(Math.floor(Math.random() * 9000) + 1000)}`

  const invoice = {
    id: `inv_${Date.now()}`,
    invoice_number: invoiceNumber,
    client_name,
    client_email,
    due_date,
    currency,
    line_items,
    notes,
    recurring_interval: recurring_interval || null,
    total,
    status: 'draft',
    public_url: `${process.env.NEXT_PUBLIC_APP_URL}/i/${token}`,
    public_token: token,
    created_at: new Date().toISOString(),
  }

  return NextResponse.json({ invoice }, { status: 201 })
}
