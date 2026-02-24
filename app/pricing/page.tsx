import Link from 'next/link'

const plans = [
  {
    name: 'Free',
    price: '$0',
    per: 'forever',
    description: 'Try it out. No credit card.',
    features: [
      '5 invoices/month',
      'Public view links',
      'PDF export',
      'Basic templates',
      'henry-invoice branding',
    ],
    cta: 'Start Free',
    href: '/dashboard',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9',
    per: '/month',
    description: 'For freelancers and solo operators.',
    features: [
      'Unlimited invoices',
      'Stripe payment collection',
      'Custom branding & logo',
      'Email reminders',
      'Recurring invoices',
      'REST API access',
      'CSV export',
    ],
    cta: 'Start Pro',
    href: '/dashboard',
    highlight: true,
  },
  {
    name: 'Team',
    price: '$29',
    per: '/month',
    description: 'For small agencies and teams.',
    features: [
      'Everything in Pro',
      'Up to 5 team members',
      'Client portal',
      'Multi-currency support',
      'Priority support',
      'Admin API',
      'MCP integration',
    ],
    cta: 'Start Team',
    href: '/dashboard',
    highlight: false,
  },
  {
    name: 'Business',
    price: '$79',
    per: '/month',
    description: 'For growing businesses.',
    features: [
      'Everything in Team',
      'Unlimited team members',
      'Advanced analytics',
      'Custom domain',
      'White-label invoices',
      'Dedicated support',
      'SLA guarantee',
    ],
    cta: 'Start Business',
    href: '/dashboard',
    highlight: false,
  },
]

export default function PricingPage() {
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

      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Simple, honest pricing</h1>
          <p className="text-gray-400 text-lg">FreshBooks charges $19/mo. We charge $9. You keep the difference.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 border ${
                plan.highlight
                  ? 'bg-amber-500/10 border-amber-500/40'
                  : 'bg-gray-900 border-gray-800'
              }`}
            >
              {plan.highlight && (
                <div className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
                  Most Popular
                </div>
              )}
              <div className="font-bold text-lg mb-1">{plan.name}</div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-gray-500 text-sm">{plan.per}</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
              <Link
                href={plan.href}
                className={`block text-center py-2 rounded-lg font-semibold text-sm transition-colors mb-6 ${
                  plan.highlight
                    ? 'bg-amber-500 hover:bg-amber-400 text-black'
                    : 'border border-gray-700 hover:border-gray-500 text-white'
                }`}
              >
                {plan.cta}
              </Link>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="text-amber-400">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-gray-500 text-sm">
          All plans include a 14-day free trial. Cancel anytime. No contracts.
        </div>
      </div>
    </div>
  )
}
