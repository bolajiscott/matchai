import '@rainbow-me/rainbowkit/styles.css';
import {
  getDefaultConfig,
  RainbowKitProvider,
} from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import {
  mainnet,
  polygon,
  optimism,
  arbitrum,
  base,
} from 'wagmi/chains';
import {
  QueryClientProvider,
  QueryClient,
} from '@tanstack/react-query';

const config = getDefaultConfig({
  appName: 'Match AI',
  projectId: 'YOUR_PROJECT_ID', // Get this from WalletConnect Cloud
  chains: [mainnet, polygon, optimism, arbitrum, base],
  ssr: false, // If your dApp uses server side rendering (SSR)
});

const queryClient = new QueryClient();

export const Web3Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={{
            blurs: {
              modalOverlay: 'small',
            },
            colors: {
              accentColor: 'hsl(263 70% 50%)',
              accentColorForeground: 'hsl(210 40% 98%)',
              actionButtonBorder: 'hsl(220 27% 12%)',
              actionButtonBorderMobile: 'hsl(220 27% 12%)',
              actionButtonSecondaryBackground: 'hsl(220 27% 8%)',
              closeButton: 'hsl(215 20.2% 65.1%)',
              closeButtonBackground: 'hsl(220 27% 8%)',
              connectButtonBackground: 'hsl(220 27% 4%)',
              connectButtonBackgroundError: 'hsl(0 84.2% 60.2%)',
              connectButtonInnerBackground: 'hsl(220 27% 6%)',
              connectButtonText: 'hsl(210 40% 98%)',
              connectButtonTextError: 'hsl(210 40% 98%)',
              connectionIndicator: 'hsl(142 76% 36%)',
              downloadBottomCardBackground: 'hsl(220 27% 6%)',
              downloadTopCardBackground: 'hsl(220 27% 8%)',
              error: 'hsl(0 84.2% 60.2%)',
              generalBorder: 'hsl(220 27% 12%)',
              generalBorderDim: 'hsl(220 27% 8%)',
              menuItemBackground: 'hsl(220 27% 8%)',
              modalBackdrop: 'hsl(220 27% 4% / 0.8)',
              modalBackground: 'hsl(220 27% 4%)',
              modalBorder: 'hsl(220 27% 12%)',
              modalText: 'hsl(210 40% 98%)',
              modalTextDim: 'hsl(215 20.2% 65.1%)',
              modalTextSecondary: 'hsl(215 20.2% 65.1%)',
              profileAction: 'hsl(220 27% 8%)',
              profileActionHover: 'hsl(220 27% 12%)',
              profileForeground: 'hsl(220 27% 6%)',
              selectedOptionBorder: 'hsl(263 70% 50%)',
              standby: 'hsl(45 93% 47%)',
            },
            fonts: {
              body: 'Inter, ui-sans-serif, system-ui, sans-serif',
            },
            radii: {
              actionButton: '0.75rem',
              connectButton: '0.75rem',
              menuButton: '0.75rem',
              modal: '0.75rem',
              modalMobile: '0.75rem',
            },
            shadows: {
              connectButton: '0 0 40px hsl(263 70% 50% / 0.3)',
              dialog: '0 10px 40px -10px hsl(220 27% 4% / 0.8)',
              profileDetailsAction: '0 4px 12px hsl(220 27% 4% / 0.4)',
              selectedOption: '0 0 30px hsl(263 70% 50% / 0.2)',
              selectedWallet: '0 0 30px hsl(263 70% 50% / 0.2)',
              walletLogo: '0 4px 12px hsl(220 27% 4% / 0.2)',
            },
          }}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
};