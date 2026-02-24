import Link from 'next/link'

export default function NewInvoicePage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex">
      <aside className="w-56 h-screen sticky top-0 border-r border-gray-800 bg-gray-950 flex flex-col p-4">
        <div className="flex items-center gap-2 mb-8 px-2">
          <span className="text-amber-400 text-xl font-bold">⚡</span>
          <span className="font-bold">henry-invoice</span>
        </div>
        <nav className="space-y-1">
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

      <main className="flex-1 p-8 max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/dashboard/invoices" className="text-gray-500 hover:text-white text-sm">← Invoices</Link>
          <span className="text-gray-700">/</span>
          <span className="text-gray-300 text-sm">New Invoice</span>
        </div>

        <h1 className="text-2xl font-bold mb-8">Create Invoice</h1>

        <form className="space-y-6">
          {/* Client info */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4 text-gray-300">Client Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Client Name</label>
                <input type="text" placeholder="Acme Corp" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Client Email</label>
                <input type="email" placeholder="billing@acme.com" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500" />
              </div>
            </div>
          </div>

          {/* Invoice details */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4 text-gray-300">Invoice Details</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Invoice #</label>
                <input type="text" placeholder="INV-0043" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Issue Date</label>
                <input type="date" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Due Date</label>
                <input type="date" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Currency</label>
                <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                  <option>CAD</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Recurring</label>
                <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500">
                  <option value="">One-time</option>
                  <option>Monthly</option>
                  <option>Weekly</option>
                  <option>Quarterly</option>
                </select>
              </div>
            </div>
          </div>

          {/* Line items */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4 text-gray-300">Line Items</h2>
            <table className="w-full text-sm mb-4">
              <thead>
                <tr className="border-b border-gray-800 text-gray-500 text-xs uppercase">
                  <th className="text-left pb-2">Description</th>
                  <th className="text-right pb-2 w-20">Qty</th>
                  <th className="text-right pb-2 w-28">Unit Price</th>
                  <th className="text-right pb-2 w-28">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="pt-3 pr-3">
                    <input type="text" placeholder="Web Design Services" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500" />
                  </td>
                  <td className="pt-3 pr-3 w-20">
                    <input type="number" placeholder="1" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500 text-right" />
                  </td>
                  <td className="pt-3 pr-3 w-28">
                    <input type="number" placeholder="$0.00" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500 text-right" />
                  </td>
                  <td className="pt-3 w-28 text-right text-gray-400">—</td>
                </tr>
              </tbody>
            </table>
            <button type="button" className="text-amber-400 hover:text-amber-300 text-sm">+ Add line item</button>
          </div>

          {/* Notes */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4 text-gray-300">Notes (optional)</h2>
            <textarea rows={3} placeholder="Payment terms, bank details, or any other notes for your client." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-amber-500 resize-none" />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors">
              Create & Send Invoice
            </button>
            <button type="button" className="border border-gray-700 text-gray-300 hover:text-white px-6 py-2.5 rounded-lg text-sm transition-colors">
              Save as Draft
            </button>
          </div>
        </form>
      </main>
    </div>
  )
}
