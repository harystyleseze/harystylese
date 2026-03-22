import { createAppKit } from '@reown/appkit/react'
import { liskSepolia } from '@reown/appkit/networks'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { QueryClient } from '@tanstack/react-query'
import type { AppKitNetwork } from '@reown/appkit/networks'

export const queryClient = new QueryClient()

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID as string

export const networks: [AppKitNetwork, ...AppKitNetwork[]] = [liskSepolia]

export const wagmiAdapter = new WagmiAdapter({ networks, projectId })

createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata: {
    name: 'HarystylesToken',
    description: 'HST Token Faucet on Lisk Sepolia',
    url: window.location.origin,
    icons: [`${window.location.origin}/favicon.ico`],
  },
  features: {
    email: false,
    socials: [],
    onramp: false,
    swaps: false,
  },
})
