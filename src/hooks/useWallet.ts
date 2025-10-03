import { useState } from 'react';

export function useWallet() {
    const [walletConnected, setWalletConnected] = useState(false);
    const [account, setAccount] = useState<string | null>(null);
    const [walletModalOpen, setWalletModalOpen] = useState(false);
    const [connecting, setConnecting] = useState(false);
    const [walletError, setWalletError] = useState<string | null>(null);

    const handleConnectWallet = () => {
        setWalletModalOpen(true);
        setWalletError(null);
    };

    const handleConnectMetaMask = async () => {
        setConnecting(true);
        setWalletError(null);
        try {
            if (!(window as any).ethereum) {
                setWalletError('MetaMask not detected. Please install MetaMask.');
                setConnecting(false);
                return;
            }
            const accounts = await (window as any).ethereum.request({ method: 'eth_requestAccounts' });
            if (accounts && accounts.length > 0) {
                setAccount(accounts[0]);
                setWalletConnected(true);
            }
        } catch (err: any) {
            setWalletError(err.message || 'Failed to connect wallet.');
        }
        setConnecting(false);
    };

    const displayAddress = account
        ? `${account.slice(0, 6)}...${account.slice(-4)}`
        : undefined;

    return {
        walletConnected,
        account,
        walletModalOpen,
        connecting,
        walletError,
        displayAddress,
        setWalletModalOpen,
        handleConnectWallet,
        handleConnectMetaMask,
    };
}