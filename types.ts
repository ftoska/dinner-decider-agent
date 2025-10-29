
export type Role = 'user' | 'model';

export interface MessagePart {
    text: string;
}

export interface Message {
    role: Role;
    parts: MessagePart[];
    timestamp: Date;
    user?: string;
    isError?: boolean;
}

export interface Recipe {
    name: string;
    description: string;
    prepTime: string;
    cookTime: string;
    servings: string;
    ingredients: string[];
    instructions: string[];
}

export interface ShoppingList {
    items: string[];
}
