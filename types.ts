export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  author: User;
  likes: number;
  category: string;
  prepTime: string; // e.g., "45 min"
  servings: number;
  ingredients: string[];
  instructions: string[];
  comments: Comment[];
}

export enum ViewState {
  LANDING = 'LANDING',
  HOME = 'HOME',
  CATEGORIES = 'CATEGORIES',
  CREATE = 'CREATE',
  AI_CHEF = 'AI_CHEF'
}

export const CATEGORIES = [
  "Pratos Principais",
  "Sobremesas",
  "Petiscos",
  "Bebidas",
  "Vegetariano"
];