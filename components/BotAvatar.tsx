
import React from 'react';
import { ChefHatIcon } from './icons';

export const BotAvatar: React.FC = () => {
    return (
        <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center bg-indigo-500 text-white">
            <ChefHatIcon className="w-6 h-6" />
        </div>
    );
};
