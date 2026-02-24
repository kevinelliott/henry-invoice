import Link from 'next/link'

const stats = [
  { label: 'Total Billed', value: '$12,400', sub: 'this month', color: 'text-white' },
  { label: 'Paid', value: '$9,300', sub: '7 invoices', color: 'text-green-400' },
  { label: 'Outstanding', value: '$2,400', sub: '2 invoices', color: 'text-amber-400' },
  { label: 'Overdue', value: '$700', sub: '1 invoice', color: 'text-red-400' },
]

const recentInvoices = [
  { id: 'INV-0042', client: 'TechStartup Inc.', amount: '$3,300', status: 'unpaid', due: 'Mar 9' },
  { id: 'INV-0041', client: 'DesignCo LLC', amount: '$1,200', status: 'paid', due: 'Feb 28' },
  { id: 'INV-0040', client: 'Freelance Labs', amount: '$2,400', status: 'paid', due: 'Feb 20' },
  { id: 'INV-0039', client: 'OldClient Corp', amount: '$700', status: 'overdue', due: 'Feb 1' },
  { id: 'INV-0038', client: 'StartupXYZ', amount: '$4,800', status: 'paid', due: 'Jan 31' },
]

const statusBadge = (status: string) => {
  const map: Record<string, string> = {
    paid: 'bg-green-500/10 text-green-400 border-green-500/20',
    unpaid: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    overdue: 'bg-red-500/10 text-red-400 border-red-500/20',
    draft: 'bg-gray-700 text-gray-400 border-gray-600',
  }
  return map[status] || map.draft
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <div className="flex">
        <aside className="w-56 h-screen sticky top-0 border-r border-gray-800 bg-gray-950 flex flex-col p-4">
          <div className="flex items-center gap-2 mb-8 px-2">
            <span className="text-amber-400 text-xl font-bold">⚡</span>
            <span className="font-bold">henry-invoice</span>
          </div>
          <nav className="space-y-1 flex-1">
            {[
              { label: '📊 Overview', href: '/dashboard', active: true },
              { label: '📄 Invoices', href: '/dashboard/invoices' },
              { label: '⚙️ Settings', href: '/dashboard/settings' },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                  item.active
                    ? 'bg-amber-500/10 text-amber-400'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-gray-800 pt-4 mt-4">
            <div className="text-xs text-gray-500 px-2 mb-2">Free Plan</div>
            <Link href="/pricing" className="block text-center bg-amber-500 hover:bg-amber-400 text-black font-semibold px-3 py-2 rounded-lg text-sm transition-colors">
              Upgrade to Pro
            </Link>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold">Overview</h1>
              <p className="text-gray-400 text-sm">February 2026</p>
            </div>
            <Link href="/dashboard/invoices/new" className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
              + New Invoice
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="text-gray-400 text-xs uppercase tracking-wide mb-2">{s.label}</div>
                <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
                <div className="text-gray-500 text-xs mt-1">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Recent invoices */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl">
            <div className="flex items-center justify-between p-5 border-b border-gray-800">
              <h2 className="font-semibold">Recent Invoices</h2>
              <Link href="/dashboard/invoices" className="text-amber-400 hover:text-amber-300 text-sm">
                View all →
              </Link>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left px-5 py-3 text-gray-500 text-xs uppercase">Invoice</th>
                  <th className="text-left px-5 py-3 text-gray-500 text-xs uppercase">Client</th>
                  <th className="text-left px-5 py-3 text-gray-500 text-xs uppercase">Amount</th>
                  <th className="text-left px-5 py-3 text-gray-500 text-xs uppercase">Status</th>
                  <th className="text-left px-5 py-3 text-gray-500 text-xs uppercase">Due</th>
                  <th className="px-5 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {recentInvoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                    <td className="px-5 py-4 text-amber-400 font-mono text-xs">{inv.id}</td>
                    <td className="px-5 py-4 text-gray-300">{inv.client}</td>
                    <td className="px-5 py-4 text-white font-semibold">{inv.amount}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full border ${statusBadge(inv.status)}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-gray-400">{inv.due}</td>
                    <td className="px-5 py-4">
                      <Link href="/dashboard/invoices" className="text-gray-500 hover:text-white text-xs">
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  )
}
