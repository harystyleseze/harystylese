import { formatUnits } from 'viem'

export function formatTokenAmount(
  amount: bigint | undefined,
  decimals = 18,
): string {
  if (amount === undefined || amount === null) return '0'
  const formatted = formatUnits(amount, decimals)
  const num = parseFloat(formatted)
  if (isNaN(num)) return '0'
  return num.toLocaleString('en-US', { maximumFractionDigits: 4, minimumFractionDigits: 0 })
}

export function formatCountdown(secondsRemaining: number): string {
  if (secondsRemaining <= 0) return 'Ready'
  const hours = Math.floor(secondsRemaining / 3600)
  const minutes = Math.floor((secondsRemaining % 3600) / 60)
  const seconds = Math.floor(secondsRemaining % 60)
  const parts: string[] = []
  if (hours > 0) parts.push(`${hours}h`)
  if (minutes > 0) parts.push(`${minutes}m`)
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`)
  return parts.join(' ')
}

export function shortenAddress(address: string): string {
  if (!address) return ''
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}
