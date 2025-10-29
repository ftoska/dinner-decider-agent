
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import type { Message, Role, Recipe, ShoppingList } from './types';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { RecipeCard } from './components/RecipeCard';
import { ShoppingListCard } from './components/ShoppingListCard';
import { useChatScroll } from './hooks/useChatScroll';
import { initChat } from './services/geminiService';
import { ChefHatIcon } from './components/icons';

const App: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'model',
            parts: [{ text: "Hello! I'm Chef Gemini, your friendly dinner planning assistant. What's on your mind for dinner tonight?" }],
            timestamp: new Date(),
        }
    ]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [chat, setChat] = useState<Chat | null>(null);
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [shoppingList, setShoppingList] = useState<ShoppingList | null>(null);
    const chatContainerRef = useChatScroll(messages);

    useEffect(() => {
        try {
            const newChat = initChat();
            setChat(newChat);
        } catch (error) {
            console.error("Failed to initialize Gemini chat:", error);
            setMessages(prev => [...prev, {
                role: 'model',
                parts: [{ text: "Sorry, I couldn't connect to my brain. Please check the API key and refresh." }],
                timestamp: new Date(),
                isError: true,
            }]);
        }
    }, []);

    const parseAndSetContent = (text: string) => {
        try {
            // Gemini may return markdown `json` block, remove it.
            const cleanText = text.replace(/^```json\s*|```\s*$/g, '');
            const parsedJson = JSON.parse(cleanText);
            if (parsedJson.recipe) {
                setRecipe(parsedJson.recipe);
                setShoppingList(null); // Clear previous shopping list
                return false; // Don't add raw JSON to chat
            }
            if (parsedJson.shoppingList) {
                setShoppingList(parsedJson.shoppingList);
                return false; // Don't add raw JSON to chat
            }
        } catch (e) {
            // Not a JSON object, treat as regular text
            return true;
        }
        return true;
    };


    const handleSendMessage = useCallback(async (text: string, user: string) => {
        if (!text.trim() || !chat) return;

        const userMessage: Message = {
            role: 'user',
            parts: [{ text: `[${user}]: ${text}` }],
            timestamp: new Date(),
            user,
        };
        setMessages(prevMessages => [...prevMessages, userMessage]);
        setIsLoading(true);

        try {
            const result = await chat.sendMessage({ message: userMessage.parts.map(p => p.text).join(' ') });
            const responseText = result.text;
            
            const shouldAddAsTextMessage = parseAndSetContent(responseText);

            if (shouldAddAsTextMessage) {
                const modelMessage: Message = {
                    role: 'model',
                    parts: [{ text: responseText }],
                    timestamp: new Date(),
                };
                setMessages(prevMessages => [...prevMessages, modelMessage]);
            }

        } catch (error) {
            console.error("Error sending message to Gemini:", error);
            const errorMessage: Message = {
                role: 'model',
                parts: [{ text: "Oops! Something went wrong while I was thinking. Please try again." }],
                timestamp: new Date(),
                isError: true,
            };
            setMessages(prevMessages => [...prevMessages, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }, [chat]);

    return (
        <div className="flex flex-col h-screen font-sans text-gray-800 dark:text-gray-200">
            <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center gap-3">
                <ChefHatIcon className="w-8 h-8 text-indigo-500" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dinner Decider Agent</h1>
            </header>
            <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
                {messages.map((msg, index) => (
                    <ChatMessage key={index} message={msg} />
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-500 rounded-full flex-shrink-0 animate-pulse"></div>
                            <div className="bg-gray-200 dark:bg-gray-700 rounded-lg p-3 max-w-lg">
                                <div className="animate-pulse flex space-x-2">
                                    <div className="rounded-full bg-gray-300 dark:bg-gray-600 h-2 w-2"></div>
                                    <div className="rounded-full bg-gray-300 dark:bg-gray-600 h-2 w-2"></div>
                                    <div className="rounded-full bg-gray-300 dark:bg-gray-600 h-2 w-2"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                 {recipe && <RecipeCard recipe={recipe} onGenerateShoppingList={() => handleSendMessage("Please generate a shopping list for this recipe.", "System")} />}
                {shoppingList && <ShoppingListCard shoppingList={shoppingList} />}
            </main>
            <footer className="bg-white dark:bg-gray-800 p-4 border-t border-gray-200 dark:border-gray-700">
                <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
            </footer>
        </div>
    );
};

export default App;