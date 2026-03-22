import { useState, useEffect, useCallback } from 'react'
import { formatCountdown } from '../utils/format'

export function useCountdown(nextRequestTime: bigint | undefined) {
  const [secondsRemaining, setSecondsRemaining] = useState(0)
  const [isExpired, setIsExpired] = useState(false)

  const calculate = useCallback(() => {
    if (!nextRequestTime || nextRequestTime === 0n) {
      setIsExpired(true)
      setSecondsRemaining(0)
      return
    }
    const remaining = Math.max(0, Math.floor((Number(nextRequestTime) * 1000 - Date.now()) / 1000))
    setSecondsRemaining(remaining)
    setIsExpired(remaining === 0)
  }, [nextRequestTime])

  useEffect(() => {
    calculate()
    const interval = setInterval(calculate, 1000)
    return () => clearInterval(interval)
  }, [calculate])

  return {
    secondsRemaining,
    isExpired,
    formatted: isExpired ? 'Ready' : formatCountdown(secondsRemaining),
  }
}
