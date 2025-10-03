import React from 'react';

interface WalletModalProps {
    open: boolean;
    onClose: () => void;
    onConnectMetaMask: () => void;
    connecting: boolean;
    account: string | null;
    error: string | null;
}

export const WalletModal: React.FC<WalletModalProps> = ({
    open,
    onClose,
    onConnectMetaMask,
    connecting,
    account,
    error,
}) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-lg shadow-lg p-12 min-w-[400px] w-full max-w-xl">
                <h2 className="text-xl font-semibold mb-6 text-center">Connect Wallet</h2>
                {account ? (
                    <div className="flex flex-col items-center">
                        <p className="text-gray-600 mb-2">Connected as:</p>
                        <div className="font-mono font-bold bg-gray-100 px-4 py-2 rounded mb-6 text-base">
                            {account}
                        </div>
                        <button
                            className="w-full py-2 px-4 rounded bg-red-100 text-red-400 font-medium hover:bg-primary-dark transition"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <button
                            className="w-full py-2 px-4 rounded bg-orange-500 text-white font-medium hover:bg-orange-600 transition mb-4"
                            onClick={onConnectMetaMask}
                            disabled={connecting}
                        >
                            {connecting ? 'Connecting...' : 'MetaMask'}
                        </button>
                        {error && (
                            <div className="text-red-600 text-sm mb-4 text-center">
                                {error.includes('install') ? (
                                    <>
                                        {error}{' '}
                                        <a
                                            href="https://metamask.io/download.html"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline text-blue-600"
                                        >
                                            Install MetaMask
                                        </a>
                                    </>
                                ) : error}
                            </div>
                        )}
                        <button
                            className="w-full py-2 px-4 rounded bg-gray-200 text-gray-800 font-medium hover:bg-gray-300 transition"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};