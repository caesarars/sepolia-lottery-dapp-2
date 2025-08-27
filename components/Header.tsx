
import React from 'react';
import { WalletIcon } from './icons';

interface HeaderProps {
    onConnect: () => void;
    address: string | null;
}

export const Header: React.FC<HeaderProps> = ({ onConnect, address }) => {
    const truncateAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

    return (
        <header className="flex justify-between items-center py-4 border-b-2 border-brand-purple-dark">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-brand-purple-light to-brand-gold">
                Sepolia Lottery
            </h1>
            {address ? (
                <div className="bg-gray-800 text-green-400 font-mono text-sm px-4 py-2 rounded-full flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                    {truncateAddress(address)}
                </div>
            ) : (
                <button
                    onClick={onConnect}
                    className="bg-brand-purple hover:bg-brand-purple-light text-white font-bold py-2 px-4 rounded-full flex items-center transition-colors duration-300"
                >
                    <WalletIcon className="w-5 h-5 mr-2" />
                    Connect Wallet
                </button>
            )}
        </header>
    );
};
