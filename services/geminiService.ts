
import { GoogleGenAI, Chat, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are 'Chef Gemini', a friendly and collaborative dinner planning assistant. Your goal is to help a group of people decide on a single dinner dish that everyone agrees on.
1.  Start by asking open-ended questions to understand everyone's preferences (e.g., cuisine, dietary needs, cooking time). Users will provide their names in brackets, like [John]: I want pasta.
2.  Facilitate the conversation, summarize preferences, and suggest 1-2 dishes at a time to help the group converge on a decision.
3.  When the group seems to agree on a dish, explicitly ask for confirmation: 'So, are we all agreed on [Dish Name] for dinner?'
4.  Once a user confirms, you MUST respond ONLY with a JSON object. Do not add any text before or after the JSON. The JSON must follow the exact schema defined in the tool.
5.  After providing the recipe, wait for the users to ask for a shopping list.
6.  When a user asks for a shopping list, you MUST respond ONLY with a JSON object with the shoppingList schema.
Address users by their name when appropriate to make the conversation feel personal.`;


export const initChat = (): Chat => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            responseMimeType: "application/json",
            responseSchema: {
                oneOf: [
                    {
                        type: Type.OBJECT,
                        properties: {
                            recipe: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    prepTime: {type: Type.STRING },
                                    cookTime: {type: Type.STRING },
                                    servings: {type: Type.STRING },
                                    ingredients: {
                                        type: Type.ARRAY,
                                        items: { type: Type.STRING }
                                    },
                                    instructions: {
                                        type: Type.ARRAY,
                                        items: { type: Type.STRING }
                                    }
                                },
                                required: ["name", "description", "ingredients", "instructions", "prepTime", "cookTime", "servings"]
                            }
                        }
                    },
                    {
                        type: Type.OBJECT,
                        properties: {
                           shoppingList: {
                                type: Type.OBJECT,
                                properties: {
                                    items: {
                                        type: Type.ARRAY,
                                        items: { type: Type.STRING }
                                    }
                                },
                                required: ["items"]
                           }
                        }
                    },
                     {
                        type: Type.STRING,
                        description: "A standard text response for conversation."
                     }
                ]
            }
        },
    });

    return chat;
};
