import { useTokenInfo } from '../../hooks/useTokenInfo'

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 rounded-xl bg-[var(--code-bg)] border border-[var(--border)] space-y-1">
      <p className="text-lg font-bold font-mono text-[var(--text-h)] truncate leading-tight">{value}</p>
      <p className="text-xs text-[var(--text)]">{label}</p>
    </div>
  )
}

export function TokenStats() {
  const {
    symbol, totalSupply, maxSupply,
    displayTotalSupply, displayMaxSupply, displayRemaining, displayRequestAmount,
    isLoading,
  } = useTokenInfo()

  const supplyPercent = totalSupply && maxSupply && maxSupply > 0n
    ? Number((totalSupply * 10000n) / maxSupply) / 100
    : 0

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-[var(--border)] p-6 animate-pulse"
        style={{ boxShadow: 'var(--card-shadow)' }}>
        <div className="h-4 bg-[var(--border)] rounded w-1/3 mb-5" />
        <div className="h-3 bg-[var(--border)] rounded-full mb-5" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 bg-[var(--border)] rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 space-y-5"
      style={{ boxShadow: 'var(--card-shadow)' }}>

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[var(--text-h)] m-0">Token Supply</h2>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] border border-[var(--accent-border)]">
          {supplyPercent.toFixed(1)}% minted
        </span>
      </div>

      {/* Gradient progress bar */}
      <div className="w-full bg-[var(--border)] rounded-full h-2.5 overflow-hidden">
        <div
          className="h-2.5 rounded-full transition-all duration-700"
          style={{
            width: `${supplyPercent}%`,
            background: 'linear-gradient(90deg, var(--accent), #a855f7)',
          }}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat label="Total Minted" value={`${displayTotalSupply} ${symbol ?? 'HST'}`} />
        <Stat label="Max Supply" value={`${displayMaxSupply} ${symbol ?? 'HST'}`} />
        <Stat label="Remaining" value={`${displayRemaining} ${symbol ?? 'HST'}`} />
        <Stat label="Per Request" value={`${displayRequestAmount} ${symbol ?? 'HST'}`} />
      </div>
    </div>
  )
}
