import { Header } from './components/layout/Header'
import { TokenStats } from './components/token/TokenStats'
import { FaucetCard } from './components/token/FaucetCard'
import { MintCard } from './components/token/MintCard'

function App() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] overflow-x-hidden">

      {/* Background glow — decorative, behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -10%, var(--glow), transparent)',
        }}
      />

      <div className="relative z-10">
        <Header />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">

          {/* Hero */}
          <div className="text-center space-y-4 pt-4 pb-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              HST · ERC20 · Lisk Sepolia
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-[var(--text-h)]"
              style={{ letterSpacing: '-0.03em' }}>
              HarystylesToken
            </h1>

            <p className="text-[var(--text)] text-base sm:text-lg max-w-sm mx-auto leading-relaxed">
              Claim{' '}
              <span className="font-semibold text-[var(--accent)]">100 HST</span>{' '}
              every 24 hours, free on Lisk Sepolia testnet
            </p>
          </div>

          {/* Supply stats */}
          <TokenStats />

          {/* Action cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FaucetCard />
            <MintCard />
          </div>

        </main>
      </div>
    </div>
  )
}

export default App
