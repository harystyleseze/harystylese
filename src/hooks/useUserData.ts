import { useAccount, useReadContracts } from 'wagmi'
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../constants/contract'
import { formatTokenAmount } from '../utils/format'

const contract = { address: CONTRACT_ADDRESS, abi: CONTRACT_ABI } as const

export function useUserData() {
  const { address, isConnected } = useAccount()

  const { data, isLoading, refetch } = useReadContracts({
    contracts: [
      { ...contract, functionName: 'balanceOf', args: [address!] },
      { ...contract, functionName: 'canRequest', args: [address!] },
      { ...contract, functionName: 'nextRequestTime', args: [address!] },
      { ...contract, functionName: 'lastRequestOf', args: [address!] },
    ],
    query: { enabled: !!address },
  })

  const [balance, canRequest, nextRequestTime, lastRequestTime] = data ?? []

  return {
    address,
    isConnected,
    balance: balance?.result as bigint | undefined,
    canRequest: canRequest?.result as boolean | undefined,
    nextRequestTime: nextRequestTime?.result as bigint | undefined,
    lastRequestTime: lastRequestTime?.result as bigint | undefined,
    displayBalance: formatTokenAmount(balance?.result as bigint | undefined),
    isLoading,
    refetch,
  }
}
