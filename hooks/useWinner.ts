// hooks/useWinners.ts
import { ethers } from 'ethers';
import { useCallback, useState } from 'react';
import { CONTRACT_ABI, CONTRACT_ADDRESS } from '../constants';

export type WinnerRow = {
  roundId: bigint;
  winner: string;
  prizeWei: bigint;
  prizeEth: string;
  players: number;
  timestamp: number;
};

export const useWinners = () => {
  const [winners, setWinners] = useState<WinnerRow[]>([]);
  const [loadingWinners, setLoadingWinners] = useState(false);
  const [errorWinners, setErrorWinners] = useState<string | null>(null);

  const fetchWinnersFromMapping = useCallback(
    async (provider: ethers.BrowserProvider, limit = 20) => {
      setLoadingWinners(true);
      setErrorWinners(null);
      try {
        const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

        // roundId saat ini menunjuk ronde AKTIF (belum ditutup).
        // Riwayat pemenang adalah 0..(roundId-1)
        const currentRoundId: bigint = await contract.roundId();

        const results: WinnerRow[] = [];
        // ambil N ronde terakhir mundur
        let start = currentRoundId > 0n ? currentRoundId - 1n : 0n;
        let count = 0;

        while (start >= 0n && count < BigInt(limit)) {
          const r = await contract.rounds(start);
          // r: {winner, prize, timestamp, players}
          // kosong kalau ronde itu belum diset (harusnya sudah kalau pickWinner dipanggil)
          if (r.winner !== ethers.ZeroAddress && r.prize !== 0n) {
            results.push({
              roundId: start,
              winner: r.winner,
              prizeWei: r.prize,
              prizeEth: ethers.formatEther(r.prize),
              players: Number(r.players),
              timestamp: Number(r.timestamp),
            });
          }
          if (start === 0n) break;
          start -= 1n;
          count++;
        }

        setWinners(results);
      } catch (e: any) {
        console.error(e);
        setErrorWinners(e?.reason || e?.message || 'Failed to fetch winners');
      } finally {
        setLoadingWinners(false);
      }
    },
    []
  );

  return { winners, loadingWinners, errorWinners, fetchWinnersFromMapping };
};
