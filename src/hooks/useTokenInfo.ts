import { useReadContracts } from 'wagmi'
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../constants/contract'
import { formatTokenAmount } from '../utils/format'

const contract = { address: CONTRACT_ADDRESS, abi: CONTRACT_ABI } as const

export function useTokenInfo() {
  const { data, isLoading, error } = useReadContracts({
    contracts: [
      { ...contract, functionName: 'name' },
      { ...contract, functionName: 'symbol' },
      { ...contract, functionName: 'totalSupply' },
      { ...contract, functionName: 'MAX_SUPPLY' },
      { ...contract, functionName: 'remainingSupply' },
      { ...contract, functionName: 'REQUEST_AMOUNT' },
      { ...contract, functionName: 'owner' },
    ],
  })

  const [name, symbol, totalSupply, maxSupply, remainingSupply, requestAmount, owner] = data ?? []

  return {
    name: name?.result as string | undefined,
    symbol: symbol?.result as string | undefined,
    totalSupply: totalSupply?.result as bigint | undefined,
    maxSupply: maxSupply?.result as bigint | undefined,
    remainingSupply: remainingSupply?.result as bigint | undefined,
    requestAmount: requestAmount?.result as bigint | undefined,
    ownerAddress: owner?.result as string | undefined,

    displayTotalSupply: formatTokenAmount(totalSupply?.result as bigint | undefined),
    displayMaxSupply: formatTokenAmount(maxSupply?.result as bigint | undefined),
    displayRemaining: formatTokenAmount(remainingSupply?.result as bigint | undefined),
    displayRequestAmount: formatTokenAmount(requestAmount?.result as bigint | undefined),

    isLoading,
    error,
  }
}
