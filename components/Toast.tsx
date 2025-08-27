
import React, { useEffect, useState } from 'react';

interface ToastProps {
    message: string;
    type: 'success' | 'error';
    onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(true);
        const timer = setTimeout(() => {
            setVisible(false);
            // Allow time for fade-out animation before calling onClose
            setTimeout(onClose, 300); 
        }, 4700);

        return () => clearTimeout(timer);
    }, [message, type, onClose]);

    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

    return (
        <div 
            className={`fixed bottom-5 right-5 p-4 rounded-lg text-white shadow-2xl transition-all duration-300 ease-in-out ${bgColor} ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}`}
        >
            <div className="flex items-center">
                <span className="font-semibold mr-2">{type === 'success' ? 'Success!' : 'Error!'}</span>
                <p>{message}</p>
                <button onClick={onClose} className="ml-4 text-xl font-bold">&times;</button>
            </div>
        </div>
    );
};
