
import React, { useState } from 'react';
import { SendIcon, UserIcon } from './icons';

interface ChatInputProps {
    onSendMessage: (text: string, user: string) => void;
    isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
    const [text, setText] = useState('');
    const [user, setUser] = useState('User 1');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim() && user.trim()) {
            onSendMessage(text, user);
            setText('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex items-center gap-2 md:gap-4">
            <div className="relative flex-shrink-0">
                 <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                    type="text"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    placeholder="Your Name"
                    className="w-32 pl-10 pr-2 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>
            <div className="relative flex-grow">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type your preference..."
                    className="w-full p-2 pr-12 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    disabled={isLoading}
                />
                 <button
                    type="submit"
                    disabled={isLoading || !text.trim() || !user.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    <SendIcon className="w-5 h-5" />
                </button>
            </div>
        </form>
    );
};
