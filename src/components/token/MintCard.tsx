import { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { isAddress } from 'viem'
import { useTokenInfo } from '../../hooks/useTokenInfo'
import { useMint } from '../../hooks/useMint'
import { TxStatus } from '../shared/TxStatus'

export function MintCard() {
  const { address } = useAccount()
  const { ownerAddress, symbol } = useTokenInfo()
  const { mint, isPending, isConfirming, isConfirmed, txHash, errorMessage, reset, isLoading } = useMint()
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')

  const isOwner = !!(address && ownerAddress && address.toLowerCase() === ownerAddress.toLowerCase())
  const isValidTo = isAddress(to)
  const isValidAmount = !!amount && parseFloat(amount) > 0
  const canSubmit = isValidTo && isValidAmount && !isLoading

  useEffect(() => {
    if (isConfirmed) { setTo(''); setAmount('') }
  }, [isConfirmed])

  if (!isOwner) return null

  return (
    <div
      className="rounded-2xl border border-[var(--accent-border)] p-6 space-y-5"
      style={{
        background: 'linear-gradient(160deg, var(--accent-bg) 0%, var(--bg) 40%)',
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--accent)] text-white">
          OWNER
        </span>
        <h3 className="text-sm font-semibold text-[var(--text-h)]">Mint Tokens</h3>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs text-[var(--text)] mb-1.5">Recipient Address</label>
          <input
            type="text"
            value={to}
            onChange={e => { reset(); setTo(e.target.value) }}
            placeholder="0x..."
            className={[
              'w-full px-3 py-2.5 rounded-xl text-sm font-mono border bg-[var(--code-bg)] text-[var(--text-h)] placeholder:text-[var(--text)] outline-none transition-all',
              'focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent',
              to && !isValidTo ? 'border-red-400' : 'border-[var(--border)]',
            ].join(' ')}
          />
          {to && !isValidTo && (
            <p className="text-red-500 text-xs mt-1">Invalid Ethereum address</p>
          )}
        </div>

        <div>
          <label className="block text-xs text-[var(--text)] mb-1.5">Amount ({symbol})</label>
          <input
            type="number"
            value={amount}
            onChange={e => { reset(); setAmount(e.target.value) }}
            placeholder="1000"
            min="1"
            className="w-full px-3 py-2.5 rounded-xl text-sm border border-[var(--border)] bg-[var(--code-bg)] text-[var(--text-h)] placeholder:text-[var(--text)] outline-none transition-all focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
          />
        </div>
      </div>

      <button
        onClick={() => mint(to, amount)}
        disabled={!canSubmit}
        className={[
          'w-full py-3.5 px-4 rounded-xl font-semibold text-base transition-all duration-200',
          canSubmit
            ? 'text-white cursor-pointer active:scale-[0.98]'
            : 'bg-[var(--code-bg)] text-[var(--text)] cursor-not-allowed opacity-50',
        ].join(' ')}
        style={canSubmit ? {
          background: 'linear-gradient(135deg, var(--accent), #7c3aed)',
          boxShadow: '0 4px 20px var(--glow), 0 2px 8px rgba(124,58,237,0.3)',
        } : {}}
      >
        {isLoading ? 'Processing…' : `Mint ${amount || '0'} ${symbol ?? 'HST'}`}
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
