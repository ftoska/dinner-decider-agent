
import React from 'react';
import type { ShoppingList } from '../types';
import { ShoppingCartIcon } from './icons';

interface ShoppingListCardProps {
    shoppingList: ShoppingList;
}

export const ShoppingListCard: React.FC<ShoppingListCardProps> = ({ shoppingList }) => {
    return (
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 my-4 w-full max-w-md mx-auto animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                    <ShoppingCartIcon className="w-7 h-7 text-green-500 dark:text-green-300" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Shopping List</h2>
            </div>
            <ul className="space-y-2">
                {shoppingList.items.map((item, index) => (
                    <li key={index} className="flex items-center bg-gray-50 dark:bg-gray-700 p-3 rounded-md">
                        <input id={`item-${index}`} type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mr-3" />
                        <label htmlFor={`item-${index}`} className="text-gray-800 dark:text-gray-200">{item}</label>
                    </li>
                ))}
            </ul>
        </div>
    );
};
