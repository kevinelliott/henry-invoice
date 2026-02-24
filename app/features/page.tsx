import Link from 'next/link'

const features = [
  {
    icon: '🔗',
    title: 'Public Invoice Links',
    desc: 'Every invoice gets a unique public URL. Share it with your client via email or message — no login needed. They see a clean, branded invoice page with a Pay Now button.',
  },
  {
    icon: '💳',
    title: 'Stripe Payment Collection',
    desc: 'Clients can pay directly on the invoice page. Stripe handles the payment processing, so funds land in your bank account within 2 business days.',
  },
  {
    icon: '📄',
    title: 'PDF Export',
    desc: 'One-click PDF generation from any invoice. Print it, attach it to an email, or archive it for accounting. Looks professional every time.',
  },
  {
    icon: '🔁',
    title: 'Recurring Invoices',
    desc: 'Set up a recurring billing schedule — weekly, monthly, quarterly — and henry-invoice auto-generates and sends the next invoice. Set it and collect it.',
  },
  {
    icon: '📊',
    title: 'Payment Dashboard',
    desc: 'See all your invoices at a glance: paid, unpaid, overdue, and draft. Revenue metrics and aging reports so you always know where your money is.',
  },
  {
    icon: '✉️',
    title: 'Automated Reminders',
    desc: 'Overdue invoices automatically trigger email reminders at 1, 7, and 14 days past due. Stop chasing clients manually.',
  },
  {
    icon: '🎨',
    title: 'Custom Branding',
    desc: 'Add your logo, choose your colors, and customize the invoice footer. Clients see your brand, not ours.',
  },
  {
    icon: '🌍',
    title: 'Multi-Currency',
    desc: 'Issue invoices in USD, EUR, GBP, CAD, and more. Clients see the amount in their local currency.',
  },
  {
    icon: '🔌',
    title: 'REST API + MCP',
    desc: 'Full REST API to create, update, and query invoices programmatically. Plus an MCP endpoint for AI-native integrations.',
  },
]

export default function FeaturesPage() {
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

      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Features</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Everything a freelancer or small business needs to get paid. Nothing they don&apos;t.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-bold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/pricing" className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-4 rounded-xl text-lg transition-colors inline-block">
            See Pricing →
          </Link>
        </div>
      </div>
    </div>
  )
}
