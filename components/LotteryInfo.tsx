
import React from 'react';
import type { LotteryData } from '../types';
import { CrownIcon, PotOfGoldIcon, TicketIcon, UsersIcon } from './icons';

interface LotteryInfoProps {
    data: LotteryData | null;
}

const InfoCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number; accentColor: string; }> = ({ icon, label, value, accentColor }) => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg border-t-4" style={{ borderColor: accentColor }}>
        <div className="flex items-center mb-3">
            {icon}
            <h3 className="text-lg font-semibold text-gray-300 ml-3">{label}</h3>
        </div>
        <p className="text-3xl font-bold tracking-tight text-white">{value}</p>
    </div>
);

export const LotteryInfo: React.FC<LotteryInfoProps> = ({ data }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <InfoCard 
                icon={<PotOfGoldIcon className="w-8 h-8 text-brand-gold" />} 
                label="Current Prize Pool"
                value={`${data?.balance ?? '0.0'} Wei`}
                accentColor="#f59e0b"
            />
            <InfoCard 
                icon={<UsersIcon className="w-8 h-8 text-blue-400" />} 
                label="Players Entered"
                value={data?.totalPlayers ?? 0}
                accentColor="#60a5fa"
            />
            <InfoCard 
                icon={<TicketIcon className="w-8 h-8 text-green-400" />} 
                label="Ticket Price"
                value={`${data?.ticketPrice ?? '...'} Wei`}
                accentColor="#4ade80"
            />
            <InfoCard 
                icon={<CrownIcon className="w-8 h-8 text-brand-purple-light" />} 
                label="Lottery Manager"
                value={data?.manager ? `${data.manager.slice(0, 6)}...${data.manager.slice(-4)}` : '...'}
                accentColor="#8b5cf6"
            />
        </div>
    );
};
