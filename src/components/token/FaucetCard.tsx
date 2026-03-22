import { useEffect } from 'react'
import { useUserData } from '../../hooks/useUserData'
import { useFaucet } from '../../hooks/useFaucet'
import { useTokenInfo } from '../../hooks/useTokenInfo'
import { CountdownTimer } from './CountdownTimer'
import { TxStatus } from '../shared/TxStatus'

export function FaucetCard() {
  const { isConnected, canRequest, nextRequestTime, displayBalance, refetch } = useUserData()
  const { symbol, displayRequestAmount } = useTokenInfo()
  const { requestToken, isPending, isConfirming, isConfirmed, txHash, errorMessage, reset, isLoading } = useFaucet()

  useEffect(() => {
    if (isConfirmed) refetch()
  }, [isConfirmed, refetch])

  /* ── Not connected ── */
  if (!isConnected) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-8 flex flex-col items-center justify-center gap-4 min-h-[260px] text-center"
        style={{ boxShadow: 'var(--card-shadow)' }}>
        <div className="w-16 h-16 rounded-full bg-[var(--accent-bg)] border border-[var(--accent-border)] flex items-center justify-center">
          <span className="text-[var(--accent)] font-bold font-mono text-lg">HST</span>
        </div>
        <div>
          <p className="font-semibold text-[var(--text-h)] text-base mb-1">Connect to claim HST</p>
          <p className="text-sm text-[var(--text)]">100 tokens free, every 24 hours</p>
        </div>
        <appkit-button />
      </div>
    )
  }

  /* ── Connected ── */
  return (
    <div
      className="rounded-2xl border border-[var(--border)] p-6 space-y-5"
      style={{
        background: 'linear-gradient(160deg, var(--accent-bg) 0%, var(--bg) 40%)',
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--text-h)]">Faucet</h3>
        <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--code-bg)] border border-[var(--border)] text-[var(--text)] font-mono">
          {symbol ?? 'HST'}
        </span>
      </div>

      {/* Balance */}
      <div className="space-y-0.5">
        <p className="text-xs text-[var(--text)]">Your Balance</p>
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-bold font-mono text-[var(--text-h)] leading-none tracking-tight">
            {displayBalance}
          </span>
          <span className="text-sm font-medium px-2 py-0.5 rounded-full bg-[var(--accent-bg)] text-[var(--accent)] border border-[var(--accent-border)]">
            {symbol}
          </span>
        </div>
      </div>

      {/* Eligibility status */}
      <div className="min-h-[52px] flex items-center">
        {canRequest === undefined ? (
          <span className="text-sm text-[var(--text)] animate-pulse">Checking eligibility…</span>
        ) : canRequest ? (
          <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
            ✓ Ready — claim {displayRequestAmount} {symbol}
          </span>
        ) : (
          <CountdownTimer nextRequestTime={nextRequestTime} onExpire={refetch} />
        )}
      </div>

      {/* Claim button */}
      <button
        onClick={() => { reset(); requestToken() }}
        disabled={!canRequest || isLoading}
        className={[
          'w-full py-3.5 px-4 rounded-xl font-semibold text-base transition-all duration-200',
          canRequest && !isLoading
            ? 'text-white cursor-pointer active:scale-[0.98]'
            : 'bg-[var(--code-bg)] text-[var(--text)] cursor-not-allowed opacity-50',
        ].join(' ')}
        style={canRequest && !isLoading ? {
          background: 'linear-gradient(135deg, var(--accent), #7c3aed)',
          boxShadow: '0 4px 20px var(--glow), 0 2px 8px rgba(124,58,237,0.3)',
        } : {}}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            {isPending ? 'Confirm in wallet…' : 'Confirming…'}
          </span>
        ) : canRequest ? (
          `Claim ${displayRequestAmount} ${symbol}`
        ) : (
          'Cooldown active'
        )}
      </button>

      <TxStatus
        isPending={isPending}
        isConfirming={isConfirming}
        isConfirmed={isConfirmed}
        txHash={txHash}
        errorMessage={errorMessage}
      />
    </div>
  )
}
