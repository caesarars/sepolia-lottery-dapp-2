import React from 'react';
import { UsersIcon, TrophyIcon } from './icons';

const truncateAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

// --- PlayerList Component ---
interface PlayerListProps {
    players: string[];
}

export const PlayerList: React.FC<PlayerListProps> = ({ players }) => {
    return (
        <div className="bg-gray-800/70 p-6 rounded-lg border border-blue-500/50 shadow-lg h-full">
            <h3 className="text-xl font-bold text-blue-300 mb-4 flex items-center">
                <UsersIcon className="w-6 h-6 mr-2" />
                Current Players ({players.length})
            </h3>
            <div className="max-h-60 overflow-y-auto pr-2">
                {players.length > 0 ? (
                    <ul className="space-y-2">
                        {players.map((player, index) => (
                            <li key={index} className="bg-gray-900 p-2 rounded-md text-sm font-mono text-gray-300 transition-colors hover:bg-gray-700">
                               <span className="text-gray-500 mr-2">{index + 1}.</span>{truncateAddress(player)}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="flex items-center justify-center h-40">
                        <p className="text-gray-400 italic">No players have entered yet. Be the first!</p>
                    </div>
                )}
            </div>
        </div>
    );
};


// --- WinnerHistory Component ---
interface WinnerHistoryProps {
    winners: string[];
}

export const WinnerHistory: React.FC<WinnerHistoryProps> = ({ winners }) => {
    return (
        <div className="bg-gray-800/70 p-6 rounded-lg border border-amber-500/50 shadow-lg h-full">
            <h3 className="text-xl font-bold text-amber-300 mb-4 flex items-center">
                <TrophyIcon className="w-6 h-6 mr-2" />
                Previous Winners
            </h3>
            <div className="max-h-60 overflow-y-auto pr-2">
                {winners.length > 0 ? (
                    <ul className="space-y-2">
                        {winners.slice().reverse().map((winner, index) => (
                            <li key={index} className="bg-gray-900 p-2 rounded-md text-sm font-mono text-gray-300 transition-colors hover:bg-gray-700">
                               <span className="font-semibold text-amber-400 mr-2">Round {winners.length - index}:</span>{truncateAddress(winner)}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="flex items-center justify-center h-40">
                         <p className="text-gray-400 italic">No winners have been picked yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
