import { NextResponse } from 'next/server'

export async function GET() {
  // Demo stats — real impl queries Supabase
  return NextResponse.json({
    period: 'February 2026',
    total_billed_usd: 12400,
    total_paid_usd: 9300,
    total_outstanding_usd: 2400,
    total_overdue_usd: 700,
    invoice_count: {
      total: 5,
      paid: 3,
      unpaid: 1,
      overdue: 1,
      draft: 0,
    },
    avg_days_to_pay: 11,
    top_clients: [
      { name: 'StartupXYZ', total_paid: 4800 },
      { name: 'Freelance Labs', total_paid: 2400 },
      { name: 'DesignCo LLC', total_paid: 1200 },
    ],
  })
}
