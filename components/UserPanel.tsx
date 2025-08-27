
import React from 'react';
import { Spinner } from './icons';

interface UserPanelProps {
    onEnter: () => void;
    ticketPrice?: string;
    loading: boolean;
}

export const UserPanel: React.FC<UserPanelProps> = ({ onEnter, ticketPrice, hasEntered, loading }) => {
    return (
        <div className="bg-gray-800/70 p-6 rounded-lg border border-brand-purple-dark shadow-md">
            <p className="text-gray-300 mb-4">
                Ready to try your luck? The ticket price is currently {ticketPrice ?? '...'} Wei.
            </p>
            <button
                onClick={onEnter}
                disabled={loading || !ticketPrice || !hasEntered}
                className="w-full bg-brand-gold hover:bg-amber-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-gray-900 font-bold py-3 px-6 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105"
            >
                {loading ? (
                    <>
                        <Spinner className="w-5 h-5 mr-2 animate-spin" />
                        Processing...
                    </>
                ) : (
                    `Enter Lottery for ${ticketPrice  ?? '...'} Wei`
                )}
            </button>
        </div>
    );
};
