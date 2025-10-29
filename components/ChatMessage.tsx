
import React from 'react';
import type { Message } from '../types';
import { UserAvatar } from './UserAvatar';
import { BotAvatar } from './BotAvatar';

interface ChatMessageProps {
    message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
    const isModel = message.role === 'model';
    const alignClass = isModel ? 'justify-start' : 'justify-end';
    const bgClass = isModel
        ? 'bg-gray-200 dark:bg-gray-700'
        : 'bg-indigo-500 text-white';
    const errorClass = message.isError ? 'bg-red-200 dark:bg-red-800 border border-red-500 text-red-800 dark:text-red-100' : '';
    const bubbleRadius = isModel ? 'rounded-r-lg rounded-bl-lg' : 'rounded-l-lg rounded-br-lg';

    return (
        <div className={`flex items-end gap-3 ${alignClass}`}>
            {isModel && <BotAvatar />}
            <div className={`px-4 py-3 ${bgClass} ${bubbleRadius} ${errorClass} max-w-lg lg:max-w-xl break-words`}>
                 {!isModel && message.user && <p className="font-bold text-sm mb-1">{message.user}</p>}
                <p className="text-sm md:text-base whitespace-pre-wrap">{message.parts.map(p => p.text).join('')}</p>
                 <p className="text-xs opacity-70 mt-2 text-right">{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
             {!isModel && <UserAvatar name={message.user} />}
        </div>
    );
};
