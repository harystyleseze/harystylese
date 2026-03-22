const EXPLORER = 'https://sepolia-blockscout.lisk.com/tx/'

interface TxStatusProps {
  isPending: boolean
  isConfirming: boolean
  isConfirmed: boolean
  txHash?: `0x${string}`
  errorMessage?: string | null
}

export function TxStatus({ isPending, isConfirming, isConfirmed, txHash, errorMessage }: TxStatusProps) {
  if (!isPending && !isConfirming && !isConfirmed && !errorMessage) return null

  return (
    <div className="mt-3 text-sm space-y-2">
      {isPending && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-blue-200 dark:border-blue-800/50 bg-blue-50/60 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 border-l-[3px] border-l-blue-500">
          <span className="animate-spin inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full flex-shrink-0" />
          <span className="font-medium">Confirm in your wallet…</span>
        </div>
      )}
      {isConfirming && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/60 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-l-[3px] border-l-amber-500">
          <span className="w-3.5 h-3.5 rounded-full bg-current animate-pulse flex-shrink-0" />
          <span className="font-medium">
            Confirming…{' '}
            {txHash && (
              <a href={`${EXPLORER}${txHash}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 opacity-80 hover:opacity-100">
                View on Blockscout ↗
              </a>
            )}
          </span>
        </div>
      )}
      {isConfirmed && (
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/60 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-l-[3px] border-l-emerald-500">
          <span className="flex-shrink-0 font-bold">✓</span>
          <span className="font-medium">
            Transaction confirmed!{' '}
            {txHash && (
              <a href={`${EXPLORER}${txHash}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 opacity-80 hover:opacity-100">
                View on Blockscout ↗
              </a>
            )}
          </span>
        </div>
      )}
      {errorMessage && !isConfirmed && (
        <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl border border-red-200 dark:border-red-800/50 bg-red-50/60 dark:bg-red-950/20 text-red-700 dark:text-red-400 border-l-[3px] border-l-red-500">
          <span className="flex-shrink-0 font-bold mt-px">✕</span>
          <span className="font-medium">{errorMessage}</span>
        </div>
      )}
    </div>
  )
}
