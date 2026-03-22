import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../constants/contract'

function parseRevertError(error: Error | null | undefined): string | null {
  if (!error) return null
  const msg = error.message
  if (msg.includes('CooldownNotExpired')) return 'Your 24-hour cooldown hasn\'t expired yet.'
  if (msg.includes('ExceedsMaxSupply')) return 'Not enough tokens remain in the supply.'
  if (msg.toLowerCase().includes('user rejected') || msg.includes('denied')) return 'Transaction cancelled.'
  if (msg.includes('insufficient funds')) return 'Insufficient ETH for gas. Get Lisk Sepolia ETH from the faucet.'
  return 'Transaction failed. Please try again.'
}

export function useFaucet() {
  const { writeContract, data: txHash, isPending, error: writeError, reset } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed, error: receiptError } =
    useWaitForTransactionReceipt({ hash: txHash })

  const requestToken = () => {
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'requestToken',
    })
  }

  const error = writeError || receiptError

  return {
    requestToken,
    txHash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
    errorMessage: parseRevertError(error),
    reset,
    isLoading: isPending || isConfirming,
  }
}
