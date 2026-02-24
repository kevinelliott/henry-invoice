import Link from 'next/link'

export default function SettingsPage() {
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
            { label: '📄 Invoices', href: '/dashboard/invoices' },
            { label: '⚙️ Settings', href: '/dashboard/settings', active: true },
          ].map((item) => (
            <Link key={item.label} href={item.href} className={`block px-3 py-2 rounded-lg text-sm transition-colors ${item.active ? 'bg-amber-500/10 text-amber-400' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8 max-w-2xl">
        <h1 className="text-2xl font-bold mb-8">Settings</h1>

        <div className="space-y-6">
          {/* Business info */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4 text-gray-300">Business Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Business Name</label>
                <input type="text" defaultValue="Acme Design Co." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Business Email</label>
                <input type="email" defaultValue="jane@acmedesign.com" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Default Currency</label>
                <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-amber-500">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                  <option>CAD</option>
                </select>
              </div>
            </div>
          </div>

          {/* API Key */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4 text-gray-300">API Key</h2>
            <div className="flex gap-2">
              <input type="text" value="hk_live_••••••••••••••••••••" readOnly className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-400 text-sm font-mono focus:outline-none" />
              <button className="border border-gray-700 text-gray-300 hover:text-white px-4 py-2.5 rounded-lg text-sm transition-colors">
                Reveal
              </button>
              <button className="border border-gray-700 text-gray-300 hover:text-white px-4 py-2.5 rounded-lg text-sm transition-colors">
                Rotate
              </button>
            </div>
            <p className="text-gray-500 text-xs mt-2">Use this key to authenticate REST API and MCP requests.</p>
          </div>

          {/* Plan */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="font-semibold mb-4 text-gray-300">Plan</h2>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Free Plan</div>
                <div className="text-gray-400 text-sm mt-1">5 invoices/month · No payment collection</div>
              </div>
              <Link href="/pricing" className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
                Upgrade to Pro ($9/mo)
              </Link>
            </div>
          </div>

          <button className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors">
            Save Changes
          </button>
        </div>
      </main>
    </div>
  )
}
