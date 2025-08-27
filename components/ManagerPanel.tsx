
import React from 'react';
import { Spinner } from './icons';

interface ManagerPanelProps {
    onPickWinner: () => void;
    loading: boolean;
    hasPlayers: boolean;
}

export const ManagerPanel: React.FC<ManagerPanelProps> = ({ onPickWinner, loading, hasPlayers }) => {
    return (
        <div className="bg-gray-800/70 p-6 rounded-lg border border-green-500 shadow-md mt-6">
             <h3 className="font-bold text-lg text-green-400 mb-2">Manager Control</h3>
            <p className="text-gray-300 mb-4">
                As the manager, you can finalize the lottery and select a winner.
            </p>
            <button
                onClick={onPickWinner}
                disabled={loading || !hasPlayers}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition-colors duration-300"
            >
                {loading ? (
                    <>
                        <Spinner className="w-5 h-5 mr-2 animate-spin" />
                        Picking Winner...
                    </>
                ) : (
                    "Pick a Winner"
                )}
            </button>
            {!hasPlayers && <p className="text-yellow-400 text-sm mt-3">There must be at least one player to pick a winner.</p>}
        </div>
    );
};
