import { useEffect } from 'react'
import { useCountdown } from '../../hooks/useCountdown'

interface CountdownTimerProps {
  nextRequestTime: bigint | undefined
  onExpire?: () => void
}

const TWENTY_FOUR_HOURS = 24 * 60 * 60

function TimeSegment({ value, unit }: { value: string; unit: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-mono font-bold text-xl text-[var(--text-h)] bg-[var(--code-bg)] border border-[var(--border)] rounded-lg px-2.5 py-1 min-w-[2.8rem] text-center leading-none">
        {value}
      </span>
      <span className="text-[10px] text-[var(--text)] mt-1 uppercase tracking-widest">{unit}</span>
    </div>
  )
}

export function CountdownTimer({ nextRequestTime, onExpire }: CountdownTimerProps) {
  const { isExpired, secondsRemaining } = useCountdown(nextRequestTime)

  useEffect(() => {
    if (isExpired) onExpire?.()
  }, [isExpired, onExpire])

  if (isExpired || !nextRequestTime || nextRequestTime === 0n) {
    return (
      <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
        ✓ Ready to claim
      </span>
    )
  }

  const hours = String(Math.floor(secondsRemaining / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((secondsRemaining % 3600) / 60)).padStart(2, '0')
  const seconds = String(Math.floor(secondsRemaining % 60)).padStart(2, '0')

  const elapsed = TWENTY_FOUR_HOURS - secondsRemaining
  const progress = Math.min(100, (elapsed / TWENTY_FOUR_HOURS) * 100)

  return (
    <div className="space-y-3 w-full">
      <p className="text-xs text-[var(--text)]">Next claim in</p>
      <div className="flex items-start gap-2">
        <TimeSegment value={hours} unit="hrs" />
        <span className="text-[var(--text)] font-bold text-lg mt-1">:</span>
        <TimeSegment value={minutes} unit="min" />
        <span className="text-[var(--text)] font-bold text-lg mt-1">:</span>
        <TimeSegment value={seconds} unit="sec" />
      </div>
      <div className="w-full bg-[var(--border)] rounded-full h-1.5 overflow-hidden">
        <div
          className="h-1.5 rounded-full transition-all duration-1000"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, var(--accent), #a855f7)',
          }}
        />
      </div>
    </div>
  )
}
