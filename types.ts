import { type ethers } from 'ethers';

export interface LotteryData {
    manager: string;
    ticketPrice: string;
    balance: string;
    totalPlayers: number;
    players: string[];
    previousWinners: string[];
    canEntered: boolean;
}

export interface WalletState {
    provider: ethers.BrowserProvider | null;
    signer: ethers.Signer | null;
    address: string | null;
}

// FIX: Add a discriminated union type for action results to improve type safety.
export type ActionResult = { success: true } | { success: false; error: string };
