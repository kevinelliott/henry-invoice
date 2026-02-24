import Link from 'next/link'

const invoices = [
  { id: 'INV-0042', client: 'TechStartup Inc.', email: 'billing@techstartup.io', amount: '$3,300', status: 'unpaid', due: 'Mar 9, 2026', created: 'Feb 23' },
  { id: 'INV-0041', client: 'DesignCo LLC', email: 'pay@designco.com', amount: '$1,200', status: 'paid', due: 'Feb 28, 2026', created: 'Feb 14' },
  { id: 'INV-0040', client: 'Freelance Labs', email: 'accounts@freelancelabs.io', amount: '$2,400', status: 'paid', due: 'Feb 20, 2026', created: 'Feb 6' },
  { id: 'INV-0039', client: 'OldClient Corp', email: 'ar@oldclient.com', amount: '$700', status: 'overdue', due: 'Feb 1, 2026', created: 'Jan 18' },
  { id: 'INV-0038', client: 'StartupXYZ', email: 'finance@startupxyz.com', amount: '$4,800', status: 'paid', due: 'Jan 31, 2026', created: 'Jan 17' },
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

export default function InvoicesPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      <aside className="w-56 h-screen sticky top-0 border-r border-gray-800 bg-gray-950 flex flex-col p-4">
        <div className="flex items-center gap-2 mb-8 px-2">
          <span className="text-amber-400 text-xl font-bold">⚡</span>
          <span className="font-bold">henry-invoice</span>
        </div>
        <nav className="space-y-1 flex-1">
          {[
            { label: '📊 Overview', href: '/dashboard' },
            { label: '📄 Invoices', href: '/dashboard/invoices', active: true },
            { label: '⚙️ Settings', href: '/dashboard/settings' },
          ].map((item) => (
            <Link key={item.label} href={item.href} className={`block px-3 py-2 rounded-lg text-sm transition-colors ${item.active ? 'bg-amber-500/10 text-amber-400' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Invoices</h1>
            <p className="text-gray-400 text-sm">5 invoices · 3 paid · 1 unpaid · 1 overdue</p>
          </div>
          <Link href="/dashboard/invoices/new" className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
            + New Invoice
          </Link>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {['All', 'Paid', 'Unpaid', 'Overdue', 'Draft'].map((tab) => (
            <button key={tab} className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${tab === 'All' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'text-gray-400 hover:text-white border border-gray-800 hover:border-gray-600'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl">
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
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  <td className="px-5 py-4">
                    <div className="text-amber-400 font-mono text-xs">{inv.id}</div>
                    <div className="text-gray-500 text-xs mt-0.5">Created {inv.created}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-gray-300">{inv.client}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{inv.email}</div>
                  </td>
                  <td className="px-5 py-4 text-white font-semibold">{inv.amount}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full border ${statusBadge(inv.status)}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-400">{inv.due}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button className="text-gray-500 hover:text-white text-xs">Copy Link</button>
                      <span className="text-gray-700">·</span>
                      <button className="text-gray-500 hover:text-white text-xs">PDF</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
