import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')

  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    platform: 'henry-invoice',
    total_businesses: 142,
    total_invoices: 3891,
    total_paid_usd: 1420500,
    total_outstanding_usd: 189300,
    mrr_usd: 2871,
    plans: {
      free: 89,
      pro: 38,
      team: 12,
      business: 3,
    },
    recent_signups_7d: 23,
    invoices_created_7d: 184,
    invoices_paid_7d: 97,
    avg_invoice_value_usd: 1240,
    churn_rate_monthly: '2.1%',
  })
}
