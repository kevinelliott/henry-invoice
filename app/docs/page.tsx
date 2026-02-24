import Link from 'next/link'

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-amber-400 text-xl font-bold">⚡</span>
          <span className="font-bold text-lg">henry-invoice</span>
        </Link>
        <Link href="/dashboard" className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
          Dashboard
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-2">Documentation</h1>
        <p className="text-gray-400 mb-12">Everything you need to integrate henry-invoice.</p>

        {/* REST API */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-amber-400">REST API v1</h2>
          <p className="text-gray-400 mb-4 text-sm">Base URL: <code className="bg-gray-900 px-2 py-1 rounded text-amber-300">https://henry-invoice.vercel.app/api/v1</code></p>

          <div className="space-y-4">
            {[
              { method: 'GET', path: '/invoices', desc: 'List all invoices for authenticated business' },
              { method: 'POST', path: '/invoices', desc: 'Create a new invoice' },
              { method: 'GET', path: '/invoices/:id', desc: 'Get a specific invoice by ID' },
              { method: 'PATCH', path: '/invoices/:id', desc: 'Update invoice (status, line items, etc.)' },
              { method: 'DELETE', path: '/invoices/:id', desc: 'Delete a draft invoice' },
              { method: 'GET', path: '/stats', desc: 'Revenue stats: total billed, paid, outstanding, overdue' },
            ].map((ep) => (
              <div key={ep.path} className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-start gap-4">
                <span className={`text-xs font-bold px-2 py-1 rounded font-mono flex-shrink-0 ${
                  ep.method === 'GET' ? 'bg-blue-500/20 text-blue-400' :
                  ep.method === 'POST' ? 'bg-green-500/20 text-green-400' :
                  ep.method === 'PATCH' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>{ep.method}</span>
                <div>
                  <code className="text-amber-300 text-sm">{ep.path}</code>
                  <p className="text-gray-400 text-sm mt-1">{ep.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Create invoice example */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Create Invoice Example</h2>
          <pre className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-sm text-gray-300 overflow-x-auto">
{`POST /api/v1/invoices
Authorization: Bearer YOUR_API_KEY

{
  "client_name": "Acme Corp",
  "client_email": "billing@acme.com",
  "due_date": "2026-03-15",
  "currency": "USD",
  "line_items": [
    {
      "description": "Web Design — March",
      "quantity": 1,
      "unit_price": 2500
    },
    {
      "description": "Hosting Setup",
      "quantity": 1,
      "unit_price": 150
    }
  ],
  "notes": "Net 14 payment terms."
}

// Response
{
  "id": "inv_abc123",
  "invoice_number": "INV-0042",
  "total": 2650,
  "status": "draft",
  "public_url": "https://henry-invoice.vercel.app/i/tok_xyz789",
  "created_at": "2026-02-24T00:00:00Z"
}`}
          </pre>
        </section>

        {/* MCP */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-amber-400">MCP Endpoint</h2>
          <p className="text-gray-400 mb-4 text-sm">
            Connect henry-invoice to Claude, GPT, or any MCP-compatible AI agent.
          </p>
          <pre className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-sm text-gray-300 overflow-x-auto">
{`POST /api/mcp

Available tools:
- list_invoices       List invoices with optional status filter
- create_invoice      Create a new invoice with line items
- update_status       Mark invoice as paid/void/sent
- get_stats           Revenue summary: billed, paid, outstanding`}
          </pre>
        </section>

        {/* Admin API */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-amber-400">Admin API</h2>
          <pre className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-sm text-gray-300 overflow-x-auto">
{`GET /api/admin?secret=YOUR_ADMIN_SECRET

Returns:
{
  "total_businesses": 142,
  "total_invoices": 3891,
  "total_paid_usd": 1420500,
  "mrr_usd": 2871,
  "plans": { "free": 89, "pro": 38, "team": 12, "business": 3 }
}`}
          </pre>
        </section>

        {/* Webhooks */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-amber-400">Stripe Webhooks</h2>
          <p className="text-gray-400 text-sm mb-4">
            Endpoint: <code className="bg-gray-900 px-2 py-1 rounded text-amber-300">/api/webhooks/stripe</code>
          </p>
          <p className="text-gray-400 text-sm">Handles: <code className="text-gray-300">payment_intent.succeeded</code>, <code className="text-gray-300">customer.subscription.created</code>, <code className="text-gray-300">customer.subscription.deleted</code></p>
        </section>

        {/* Supabase schema */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-amber-400">Database Schema</h2>
          <pre className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-sm text-gray-300 overflow-x-auto">
{`businesses (id, user_id, name, email, logo_url, stripe_customer_id, plan, created_at)
invoices   (id, business_id, invoice_number, client_name, client_email,
            status, currency, total, due_date, public_token, sent_at,
            paid_at, recurring_interval, created_at)
line_items (id, invoice_id, description, quantity, unit_price, amount)
profiles   (id, user_id, full_name, plan, stripe_subscription_id)`}
          </pre>
        </section>
      </div>
    </div>
  )
}
