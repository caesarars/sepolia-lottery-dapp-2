import React, { useState } from 'react';
import { Header } from './components/Header';
import { LotteryInfo } from './components/LotteryInfo';
import { ManagerPanel } from './components/ManagerPanel';
import { Toast } from './components/Toast';
import { UserPanel } from './components/UserPanel';
import { WinnersList } from './components/WinnerList';
import { useLottery } from './hooks/useLottery';
import { useWinners } from './hooks/useWinner';


export default function App(): React.ReactNode {
    const {
        wallet,
        lotteryData,
        isManager,
        loading,
        error,
        connectWallet,
        enterLottery,
        pickWinner,
        canEnter,
    } = useLottery();

    const {
        winners,
        loadingWinners,
        errorWinners,
        fetchWinnersFromMapping,
    } = useWinners();

    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

    const showToast = (message: string, type: 'success' | 'error') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 5000);
    };

    const handleEnterLottery = async () => {
        const result = await enterLottery();
        if (result.success) {
            showToast('Successfully entered the lottery!', 'success');
        } else {
            showToast(result.error || 'Failed to enter lottery.', 'error');
        }
    };

    const handlePickWinner = async () => {
        const result = await pickWinner();
        if (result.success) {
            showToast('Winner has been picked and paid!', 'success');
        } else {
            showToast(result.error || 'Failed to pick a winner.', 'error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 sm:p-6">
            <div className="w-full max-w-4xl mx-auto">
                <Header 
                    onConnect={connectWallet} 
                    address={wallet.address} 
                />

                <main className="mt-8">
                    <LotteryInfo data={lotteryData} />

                    {wallet.address ? (
                        <>
                            <div className="mt-8 grid grid-cols-1 md:grid-cols-1 gap-8">
                                <div>
                                    <h2 className="text-2xl font-bold text-brand-gold mb-4">Player Actions</h2>
                                    <UserPanel 
                                        onEnter={handleEnterLottery} 
                                        ticketPrice={lotteryData?.ticketPrice}
                                        hasEntered={canEnter}
                                        loading={loading.enter}
                                    />
                                </div>
                                <div>
                                    {isManager && (
                                        <>
                                            <h2 className="text-2xl font-bold text-brand-gold mb-4 mt-8">Manager Actions</h2>
                                            <ManagerPanel 
                                                onPickWinner={handlePickWinner}
                                                loading={loading.pickWinner}
                                                hasPlayers={(lotteryData?.totalPlayers ?? 0) > 0}
                                            />
                                        </>
                                    )}
                                </div>
                            </div>
                            {lotteryData && (
                                <div className="mt-12">
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="mt-12 text-center bg-gray-800/50 p-8 rounded-lg border border-brand-purple-dark">
                            <h2 className="text-3xl font-bold mb-4">Welcome to the Lottery!</h2>
                            <p className="text-gray-300 mb-6">Connect your wallet to participate and view lottery details.</p>
                            <button
                                onClick={connectWallet}
                                className="bg-brand-gold hover:bg-amber-500 text-gray-900 font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
                            >
                                Connect Wallet
                            </button>
                        </div>
                    )}
                    <WinnersList
                         winners={winners}
                         loading={loadingWinners}
                         error={errorWinners}
                         onRefresh={() => wallet.provider && fetchWinnersFromMapping(wallet.provider, 25)}
                     />
                </main>
            </div>
            {toast && (
                 <Toast 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={() => setToast(null)} 
                />
            )}
        </div>
    );
}
