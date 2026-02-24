import { NextRequest, NextResponse } from 'next/server'

const tools = [
  {
    name: 'list_invoices',
    description: 'List invoices, optionally filtered by status',
    inputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string', enum: ['paid', 'unpaid', 'overdue', 'draft'], description: 'Filter by status' },
        limit: { type: 'number', description: 'Max results (default 20)' },
      },
    },
  },
  {
    name: 'create_invoice',
    description: 'Create a new invoice and return a public view link',
    inputSchema: {
      type: 'object',
      required: ['client_name', 'client_email', 'due_date', 'line_items'],
      properties: {
        client_name: { type: 'string' },
        client_email: { type: 'string' },
        due_date: { type: 'string', description: 'YYYY-MM-DD' },
        currency: { type: 'string', default: 'USD' },
        line_items: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              description: { type: 'string' },
              quantity: { type: 'number' },
              unit_price: { type: 'number' },
            },
          },
        },
        notes: { type: 'string' },
      },
    },
  },
  {
    name: 'update_status',
    description: 'Update the status of an invoice (mark paid, void, or sent)',
    inputSchema: {
      type: 'object',
      required: ['invoice_id', 'status'],
      properties: {
        invoice_id: { type: 'string' },
        status: { type: 'string', enum: ['paid', 'void', 'sent'] },
      },
    },
  },
  {
    name: 'get_stats',
    description: 'Get revenue statistics: total billed, paid, outstanding, overdue',
    inputSchema: { type: 'object', properties: {} },
  },
]

export async function GET() {
  return NextResponse.json({ tools, name: 'henry-invoice', version: '1.0.0' })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { tool, input } = body

  if (!tool) {
    return NextResponse.json({ error: 'tool is required' }, { status: 400 })
  }

  switch (tool) {
    case 'list_invoices': {
      const invoices = [
        { id: 'inv_001', invoice_number: 'INV-0042', client_name: 'TechStartup Inc.', amount: 3300, status: 'unpaid', due_date: '2026-03-09' },
        { id: 'inv_002', invoice_number: 'INV-0041', client_name: 'DesignCo LLC', amount: 1200, status: 'paid', due_date: '2026-02-28' },
        { id: 'inv_003', invoice_number: 'INV-0039', client_name: 'OldClient Corp', amount: 700, status: 'overdue', due_date: '2026-02-01' },
      ]
      const filtered = input?.status ? invoices.filter(i => i.status === input.status) : invoices
      return NextResponse.json({ result: { invoices: filtered.slice(0, input?.limit || 20) } })
    }

    case 'create_invoice': {
      const { client_name, client_email, due_date, line_items = [], currency = 'USD', notes } = input || {}
      if (!client_name || !client_email) {
        return NextResponse.json({ error: 'client_name and client_email required' }, { status: 400 })
      }
      const total = line_items.reduce((s: number, i: { quantity: number; unit_price: number }) => s + (i.quantity * i.unit_price), 0)
      const token = `tok_${Math.random().toString(36).slice(2, 10)}`
      return NextResponse.json({
        result: {
          id: `inv_${Date.now()}`,
          invoice_number: `INV-${String(Math.floor(Math.random() * 9000) + 1000)}`,
          client_name, client_email, due_date, currency, notes, line_items,
          total, status: 'draft',
          public_url: `${process.env.NEXT_PUBLIC_APP_URL}/i/${token}`,
          created_at: new Date().toISOString(),
        }
      })
    }

    case 'update_status': {
      const { invoice_id, status } = input || {}
      if (!invoice_id || !status) {
        return NextResponse.json({ error: 'invoice_id and status required' }, { status: 400 })
      }
      return NextResponse.json({ result: { invoice_id, status, updated_at: new Date().toISOString() } })
    }

    case 'get_stats': {
      return NextResponse.json({
        result: {
          total_billed_usd: 12400,
          total_paid_usd: 9300,
          outstanding_usd: 2400,
          overdue_usd: 700,
          invoice_count: { total: 5, paid: 3, unpaid: 1, overdue: 1 },
        }
      })
    }

    default:
      return NextResponse.json({ error: `Unknown tool: ${tool}` }, { status: 400 })
  }
}
