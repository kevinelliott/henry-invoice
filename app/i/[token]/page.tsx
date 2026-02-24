import Link from 'next/link'

// Demo public invoice view — real version fetches from DB via token
export default function PublicInvoicePage({ params }: { params: { token: string } }) {
  const invoice = {
    number: 'INV-0042',
    status: 'unpaid',
    from: { name: 'Acme Design Co.', email: 'jane@acmedesign.com' },
    to: { name: 'TechStartup Inc.', email: 'billing@techstartup.io' },
    issued: 'February 23, 2026',
    due: 'March 9, 2026',
    currency: 'USD',
    lineItems: [
      { description: 'Brand Identity Design', qty: 1, unitPrice: 2400, amount: 2400 },
      { description: 'Logo Variations (×3)', qty: 3, unitPrice: 300, amount: 900 },
    ],
    subtotal: 3300,
    total: 3300,
    notes: 'Net 14 payment terms. Thank you for your business!',
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-start justify-center py-12 px-4">
      <div className="w-full max-w-2xl">
        {/* Header bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">⚡</span>
            <span className="text-gray-400 text-sm">henry-invoice</span>
          </div>
          <div className="flex gap-2">
            <button className="border border-gray-700 text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm transition-colors">
              Download PDF
            </button>
          </div>
        </div>

        {/* Invoice card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
          {/* Invoice header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <div className="text-2xl font-bold">{invoice.number}</div>
              <div className="text-gray-500 text-sm mt-1">Issued {invoice.issued}</div>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium border ${
              invoice.status === 'paid'
                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                : invoice.status === 'overdue'
                ? 'bg-red-500/10 text-red-400 border-red-500/20'
                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            }`}>
              {invoice.status.toUpperCase()}
            </div>
          </div>

          {/* From / To */}
          <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-gray-800">
            <div>
              <div className="text-gray-500 text-xs uppercase tracking-wide mb-2">From</div>
              <div className="text-white font-medium">{invoice.from.name}</div>
              <div className="text-gray-400 text-sm">{invoice.from.email}</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs uppercase tracking-wide mb-2">Bill To</div>
              <div className="text-white font-medium">{invoice.to.name}</div>
              <div className="text-gray-400 text-sm">{invoice.to.email}</div>
            </div>
          </div>

          {/* Due date */}
          <div className="mb-6 pb-6 border-b border-gray-800">
            <div className="text-gray-500 text-xs uppercase tracking-wide mb-1">Due Date</div>
            <div className="text-white font-medium">{invoice.due}</div>
          </div>

          {/* Line items */}
          <table className="w-full text-sm mb-6">
            <thead>
              <tr className="border-b border-gray-800 text-gray-500 text-xs uppercase">
                <th className="text-left pb-3">Description</th>
                <th className="text-right pb-3">Qty</th>
                <th className="text-right pb-3">Rate</th>
                <th className="text-right pb-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lineItems.map((item, i) => (
                <tr key={i} className="border-b border-gray-800/50">
                  <td className="py-3 text-gray-300">{item.description}</td>
                  <td className="py-3 text-right text-gray-400">{item.qty}</td>
                  <td className="py-3 text-right text-gray-400">${item.unitPrice.toLocaleString()}</td>
                  <td className="py-3 text-right text-white">${item.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="text-right pt-4 text-gray-400 text-sm">Subtotal</td>
                <td className="text-right pt-4 text-gray-300">${invoice.subtotal.toLocaleString()}</td>
              </tr>
              <tr>
                <td colSpan={3} className="text-right pt-2 font-bold text-white">Total ({invoice.currency})</td>
                <td className="text-right pt-2 font-bold text-xl text-white">${invoice.total.toLocaleString()}</td>
              </tr>
            </tfoot>
          </table>

          {/* Notes */}
          {invoice.notes && (
            <div className="mb-6 pb-6 border-b border-gray-800">
              <div className="text-gray-500 text-xs uppercase tracking-wide mb-2">Notes</div>
              <div className="text-gray-400 text-sm">{invoice.notes}</div>
            </div>
          )}

          {/* Pay button */}
          {invoice.status !== 'paid' && (
            <button className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 rounded-xl text-lg transition-colors">
              Pay ${invoice.total.toLocaleString()} Now
            </button>
          )}
          {invoice.status === 'paid' && (
            <div className="w-full bg-green-500/10 border border-green-500/20 text-green-400 font-bold py-4 rounded-xl text-center">
              ✓ Paid — Thank you!
            </div>
          )}
        </div>

        <div className="text-center mt-6 text-gray-600 text-xs">
          Powered by <Link href="/" className="text-gray-500 hover:text-white">henry-invoice</Link>
        </div>
      </div>
    </div>
  )
}
