import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseUnits } from 'viem'
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../constants/contract'

export function useMint() {
  const { writeContract, data: txHash, isPending, error: writeError, reset } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed, error: receiptError } =
    useWaitForTransactionReceipt({ hash: txHash })

  const mint = (to: string, amountString: string) => {
    if (!to || !amountString) return
    const amount = parseUnits(amountString, 18)
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'mint',
      args: [to as `0x${string}`, amount],
    })
  }

  const error = writeError || receiptError

  const errorMessage = (() => {
    if (!error) return null
    const msg = error.message
    if (msg.includes('OwnableUnauthorizedAccount')) return 'Only the contract owner can mint.'
    if (msg.includes('ExceedsMaxSupply')) return 'Amount exceeds remaining supply.'
    if (msg.includes('ZeroAmount')) return 'Amount must be greater than zero.'
    if (msg.includes('ZeroAddress')) return 'Recipient address cannot be zero.'
    if (msg.toLowerCase().includes('user rejected')) return 'Transaction cancelled.'
    return 'Transaction failed. Please try again.'
  })()

  return {
    mint,
    txHash,
    isPending,
    isConfirming,
    isConfirmed,
    error,
    errorMessage,
    reset,
    isLoading: isPending || isConfirming,
  }
}
