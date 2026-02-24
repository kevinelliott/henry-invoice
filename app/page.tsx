import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-amber-400 text-xl font-bold">⚡</span>
          <span className="font-bold text-lg">henry-invoice</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-gray-400">
          <Link href="/features" className="hover:text-white transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
          <Link href="/dashboard" className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-4 py-2 rounded-lg transition-colors">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm px-4 py-2 rounded-full mb-8">
          <span>✨</span>
          <span>No enterprise tax. Just invoices.</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Invoicing that doesn&apos;t{' '}
          <span className="text-amber-400">cost like FreshBooks</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Create professional invoices, share public view links, track payments, and export PDFs.
          Built for freelancers and small teams who refuse to pay $30/mo for a form.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/dashboard" className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-8 py-4 rounded-xl text-lg transition-colors">
            Start Free — No Card Required
          </Link>
          <Link href="/pricing" className="border border-gray-700 hover:border-gray-500 text-white px-8 py-4 rounded-xl text-lg transition-colors">
            View Pricing →
          </Link>
        </div>
        <p className="text-gray-500 text-sm mt-4">Free tier includes 5 invoices/mo. Upgrade anytime.</p>
      </section>

      {/* Demo invoice card */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="text-2xl font-bold text-white">INVOICE #0042</div>
              <div className="text-gray-500 text-sm mt-1">Issued: Feb 23, 2026 · Due: Mar 9, 2026</div>
            </div>
            <div className="text-right">
              <div className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full text-sm font-medium">
                UNPAID
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <div className="text-gray-500 text-xs uppercase tracking-wide mb-2">From</div>
              <div className="text-white font-medium">Acme Design Co.</div>
              <div className="text-gray-400 text-sm">jane@acmedesign.com</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs uppercase tracking-wide mb-2">To</div>
              <div className="text-white font-medium">TechStartup Inc.</div>
              <div className="text-gray-400 text-sm">billing@techstartup.io</div>
            </div>
          </div>
          <table className="w-full text-sm mb-6">
            <thead>
              <tr className="border-b border-gray-800 text-gray-500 text-xs uppercase">
                <th className="text-left py-2">Description</th>
                <th className="text-right py-2">Qty</th>
                <th className="text-right py-2">Rate</th>
                <th className="text-right py-2">Amount</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-gray-800/50">
                <td className="py-3">Brand Identity Design</td>
                <td className="text-right py-3">1</td>
                <td className="text-right py-3">$2,400</td>
                <td className="text-right py-3">$2,400</td>
              </tr>
              <tr className="border-b border-gray-800/50">
                <td className="py-3">Logo Variations (×3)</td>
                <td className="text-right py-3">3</td>
                <td className="text-right py-3">$300</td>
                <td className="text-right py-3">$900</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="text-right pt-4 text-gray-400">Total</td>
                <td className="text-right pt-4 text-white font-bold text-lg">$3,300</td>
              </tr>
            </tfoot>
          </table>
          <div className="flex gap-3">
            <button className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-5 py-2 rounded-lg text-sm transition-colors">
              Pay Now
            </button>
            <button className="border border-gray-700 text-gray-300 hover:text-white px-5 py-2 rounded-lg text-sm transition-colors">
              Download PDF
            </button>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Everything you need. Nothing you don&apos;t.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '🔗', title: 'Public View Links', desc: 'Share a clean, branded invoice URL with your client. No login required.' },
            { icon: '📄', title: 'PDF Export', desc: 'One-click PDF generation. Print or email it the old-fashioned way.' },
            { icon: '💳', title: 'Stripe Payments', desc: 'Clients pay directly on the invoice page. Funds land in your Stripe account.' },
            { icon: '🔁', title: 'Recurring Invoices', desc: 'Set it and forget it — auto-generate invoices on your billing cycle.' },
            { icon: '📊', title: 'Payment Tracking', desc: 'See what\'s paid, unpaid, and overdue at a glance.' },
            { icon: '✉️', title: 'Email Reminders', desc: 'Auto-send reminders for overdue invoices. Stop chasing.' },
          ].map((f) => (
            <div key={f.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="font-semibold text-white mb-2">{f.title}</div>
              <div className="text-gray-400 text-sm">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Competitor comparison */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why not FreshBooks or QuickBooks?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left py-3 text-gray-400"></th>
                <th className="text-center py-3 text-amber-400 font-bold">henry-invoice</th>
                <th className="text-center py-3 text-gray-500">FreshBooks</th>
                <th className="text-center py-3 text-gray-500">QuickBooks</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {[
                ['Starting price', '$9/mo', '$19/mo', '$30/mo'],
                ['Public invoice links', '✅', '✅', '✅'],
                ['PDF export', '✅', '✅', '✅'],
                ['Stripe payments', '✅', '✅', '✅'],
                ['API access', '✅', '❌', '❌'],
                ['Free tier', '✅ (5 invoices)', '30-day trial', '❌'],
                ['Accounting bloat', '❌ None', '✅ Lots', '✅✅✅'],
              ].map(([label, ...vals]) => (
                <tr key={label} className="border-b border-gray-800/50">
                  <td className="py-3 text-gray-400">{label}</td>
                  <td className="text-center py-3 font-medium text-white">{vals[0]}</td>
                  <td className="text-center py-3 text-gray-500">{vals[1]}</td>
                  <td className="text-center py-3 text-gray-500">{vals[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to get paid?</h2>
        <p className="text-gray-400 mb-8">Start free. Upgrade when you need more.</p>
        <Link href="/dashboard" className="bg-amber-500 hover:bg-amber-400 text-black font-bold px-10 py-4 rounded-xl text-lg transition-colors inline-block">
          Create Your First Invoice →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-6 py-8 text-center text-gray-500 text-sm">
        <p>henry-invoice · Built by Henry · <Link href="/docs" className="hover:text-white">Docs</Link> · <Link href="/pricing" className="hover:text-white">Pricing</Link></p>
      </footer>
    </div>
  )
}
