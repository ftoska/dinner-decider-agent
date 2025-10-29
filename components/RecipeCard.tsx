
import React from 'react';
import type { Recipe } from '../types';
import { BookOpenIcon, ClockIcon, UsersIcon, ShoppingCartIcon, UtensilsIcon } from './icons';


interface RecipeCardProps {
    recipe: Recipe;
    onGenerateShoppingList: () => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onGenerateShoppingList }) => {
    return (
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 my-4 w-full max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
                <div className="bg-indigo-100 dark:bg-indigo-900 p-3 rounded-full">
                    <UtensilsIcon className="w-8 h-8 text-indigo-500 dark:text-indigo-300" />
                </div>
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{recipe.name}</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">{recipe.description}</p>
                </div>
            </div>

             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 text-center text-sm">
                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                    <ClockIcon className="w-5 h-5 mx-auto mb-1 text-gray-500 dark:text-gray-400" />
                    <span className="font-semibold">Prep:</span> {recipe.prepTime}
                </div>
                 <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg">
                    <ClockIcon className="w-5 h-5 mx-auto mb-1 text-gray-500 dark:text-gray-400" />
                    <span className="font-semibold">Cook:</span> {recipe.cookTime}
                </div>
                 <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg col-span-2 md:col-span-1">
                    <UsersIcon className="w-5 h-5 mx-auto mb-1 text-gray-500 dark:text-gray-400" />
                    <span className="font-semibold">Servings:</span> {recipe.servings}
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                    <h3 className="text-xl font-semibold mb-3 border-b-2 border-indigo-300 pb-2">Ingredients</h3>
                    <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                        {recipe.ingredients.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
                <div className="md:col-span-2">
                    <h3 className="text-xl font-semibold mb-3 border-b-2 border-indigo-300 pb-2">Instructions</h3>
                    <ol className="space-y-3 list-decimal list-inside text-gray-700 dark:text-gray-300">
                        {recipe.instructions.map((step, index) => (
                             <li key={index} className="pl-2">{step}</li>
                        ))}
                    </ol>
                </div>
            </div>

            <div className="mt-8 text-center">
                <button 
                    onClick={onGenerateShoppingList}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition-transform transform hover:scale-105"
                >
                    <ShoppingCartIcon className="w-5 h-5" />
                    Generate Shopping List
                </button>
            </div>
        </div>
    );
};
