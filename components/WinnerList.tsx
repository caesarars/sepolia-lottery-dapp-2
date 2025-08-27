
export type WinnerRow = {
  roundId: bigint;
  winner: string;
  prizeWei: bigint;
  prizeEth: string;
  players: number;
  timestamp: number; // seconds
};

type Props = {
  winners: WinnerRow[];
  loading: boolean;
  error?: string | null;
  onRefresh?: () => void;
};

export function WinnersList({ winners, loading, error, onRefresh }: Props) {
  return (
    <div className="bg-gray-800/50 rounded-lg border border-gray-700 p-4 mt-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl md:text-2xl font-bold text-amber-400">Winners History</h2>
        <button
          onClick={onRefresh}
          className="text-sm bg-gray-100 text-gray-900 px-3 py-1.5 rounded hover:bg-white disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {error && (
        <div className="mb-3 text-red-400 text-sm">{error}</div>
      )}

      {loading && winners.length === 0 ? (
        <div className="py-6 text-center text-gray-300">Loading winners…</div>
      ) : winners.length === 0 ? (
        <div className="py-6 text-center text-gray-300">No winners yet — be the first! 🎉</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-300 border-b border-gray-700">
                <th className="py-2 pr-4">Round</th>
                <th className="py-2 pr-4">Winner</th>
                <th className="py-2 pr-4">Prize (ETH)</th>
                <th className="py-2 pr-4">Players</th>
                <th className="py-2 pr-4">Time</th>
                <th className="py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {winners.map((w) => (
                <tr key={w.roundId.toString()}>
                  <td className="py-2 pr-4 font-mono">#{w.roundId.toString()}</td>
                  <td className="py-2 pr-4 break-all">{w.winner}</td>
                  <td className="py-2 pr-4 font-mono">{w.prizeEth}</td>
                  <td className="py-2 pr-4">{w.players}</td>
                  <td className="py-2 pr-4">
                    {new Date(w.timestamp * 1000).toLocaleString()}
                  </td>
                  <td className="py-2 pr-0">
                    <a
                      href={`https://sepolia.etherscan.io/address/${w.winner}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-amber-400 hover:underline"
                    >
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
