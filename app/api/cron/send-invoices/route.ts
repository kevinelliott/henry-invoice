import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const today = new Date().toISOString().split('T')[0]
  console.log(`[cron] Running invoice cron for ${today}`)

  // In prod:
  // 1. Query recurring invoices where next_send_date = today
  //    → Generate new invoice, send via Resend, update next_send_date
  // 2. Query unpaid invoices where due_date was 1, 7, or 14 days ago
  //    → Send overdue reminder via Resend

  const results = {
    date: today,
    recurring_invoices_sent: 0,
    overdue_reminders_sent: 0,
    errors: [],
  }

  // Simulate recurring invoice generation
  const recurringDue: { id: string; client_name: string; interval: string }[] = []
  for (const inv of recurringDue) {
    try {
      console.log(`[cron] Generating recurring invoice for ${inv.client_name} (${inv.interval})`)
      results.recurring_invoices_sent++
    } catch (err) {
      console.error(`[cron] Error for invoice ${inv.id}:`, err)
    }
  }

  // Simulate overdue reminders
  const overdueInvoices: { id: string; client_email: string; days_overdue: number }[] = []
  for (const inv of overdueInvoices) {
    try {
      console.log(`[cron] Sending overdue reminder to ${inv.client_email} (${inv.days_overdue}d overdue)`)
      results.overdue_reminders_sent++
    } catch (err) {
      console.error(`[cron] Reminder error for invoice ${inv.id}:`, err)
    }
  }

  console.log('[cron] Done:', results)
  return NextResponse.json(results)
}
