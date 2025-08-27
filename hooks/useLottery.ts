import { ethers } from 'ethers';
import { useCallback, useEffect, useState } from 'react';
import { CONTRACT_ABI, CONTRACT_ADDRESS } from '../constants';
// FIX: Import ActionResult for explicit return types.
import type { ActionResult, LotteryData, WalletState } from '../types';

// Extend the Window interface to include ethereum
declare global {
    interface Window {
        ethereum?: any;
    }
}

export const useLottery = () => {
    const [wallet, setWallet] = useState<WalletState>({
        provider: null,
        signer: null,
        address: null,
    });
    const [lotteryData, setLotteryData] = useState<LotteryData | null>(null);
    const [isManager, setIsManager] = useState(false);
    const [loading, setLoading] = useState({
        connect: false,
        fetch: false,
        enter: false,
        pickWinner: false
    });
    const [error, setError] = useState<string | null>(null);

    // FIX: Add explicit return type to handleError to aid type inference.
    const handleError = (err: any, defaultMessage: string): { success: false; error: string } => {
        console.error(err);
        const message = err.reason || err.message || defaultMessage;
        setError(message);
        return { success: false, error: message };
    };

    const [canEnter, setCanEnter] = useState<boolean | null>(null);

    const fetchLotteryData = useCallback(async (provider: ethers.BrowserProvider) => {
        setLoading(prev => ({ ...prev, fetch: true }));
        setError(null);
        try {
            const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
            const [manager, ticketPrice, balance, totalPlayers, players] = await Promise.all([
                contract.manager(),
                contract.getTicketPrice(),
                contract.getBalance(),
                contract.getTotalPlayers(),
                contract.getPlayers,
            ]);
            setLotteryData({
                manager,
                ticketPrice: ethers.formatUnits(ticketPrice, "wei"),
                balance: ethers.formatUnits(balance, "wei"),
                totalPlayers: Number(totalPlayers),
                players,
            });

        } catch (err) {
            handleError(err, 'Failed to fetch lottery data. Make sure you are on the Sepolia network and the contract address is correct.');
        } finally {
            setLoading(prev => ({ ...prev, fetch: false }));
        }
    }, [canEnter]);


    const connectWallet = useCallback(async () => {
        if (!window.ethereum) {
            setError('MetaMask is not installed. Please install it to use this dApp.');
            return;
        }

        setLoading(prev => ({ ...prev, connect: true }));
        setError(null);

        try {
            const provider = new ethers.BrowserProvider(window.ethereum);
            await provider.send('eth_requestAccounts', []);
            const signer = await provider.getSigner();
            const address = await signer.getAddress();
            const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
            const canEntered = await contract.canEnter(address)
            setCanEnter(canEntered)
            setWallet({ provider, signer, address });
            await fetchLotteryData(provider);

        } catch (err) {
            handleError(err, 'Failed to connect wallet.');
        } finally {
            setLoading(prev => ({ ...prev, connect: false }));
        }
    }, [fetchLotteryData]);

    // FIX: Add explicit return type to ensure correct type narrowing in consuming components.
    const enterLottery = useCallback(async (): Promise<ActionResult> => {
        if (!wallet.signer || !lotteryData) {
             return { success: false, error: 'Wallet not connected or lottery data not loaded.' };
        }

        setLoading(prev => ({ ...prev, enter: true }));
        setError(null);
        
        try {
            const tx = await wallet.signer.sendTransaction(
                {
                    to: CONTRACT_ADDRESS,
                    value: ethers.parseUnits(lotteryData.ticketPrice, "wei")
                }
            );
            await tx.wait();
            if(wallet.provider) await fetchLotteryData(wallet.provider);
            return { success: true };
        } catch (err) {
            console.error(err)
            return handleError(err, 'Failed to enter lottery.');
        } finally {
            setLoading(prev => ({ ...prev, enter: false }));
        }
    }, [wallet.signer, wallet.provider, lotteryData, fetchLotteryData]);

    // FIX: Add explicit return type to ensure correct type narrowing in consuming components.
    const pickWinner = useCallback(async (): Promise<ActionResult> => {
        if (!wallet.signer) {
            return { success: false, error: 'Wallet not connected.' };
        }

        setLoading(prev => ({ ...prev, pickWinner: true }));
        setError(null);

        try {
            const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, wallet.signer);
            const tx = await contract.pickWinner();
            await tx.wait();
            if(wallet.provider) await fetchLotteryData(wallet.provider);
            return { success: true };
        } catch (err) {
            return handleError(err, 'Failed to pick a winner.');
        } finally {
            setLoading(prev => ({ ...prev, pickWinner: false }));
        }
    }, [wallet.signer, wallet.provider, fetchLotteryData]);

    useEffect(() => {
        if (wallet.address && lotteryData?.manager) {
            setIsManager(wallet.address.toLowerCase() === lotteryData.manager.toLowerCase());
        } else {
            setIsManager(false);
        }
    }, [wallet.address, lotteryData]);

    return { wallet, lotteryData, isManager, loading, error, connectWallet, enterLottery, pickWinner, canEnter };
};
