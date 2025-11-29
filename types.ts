
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  emoji: string;
  category: 'jus' | 'smoothie' | 'food' | 'snack';
  tags: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export enum ChatSender {
  USER = 'user',
  AI = 'ai',
  SYSTEM = 'system'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: ChatSender;
  timestamp: Date;
}

export const PRODUCTS: Product[] = [
  {
    id: 'coco-benin',
    name: 'Coco Fraîche',
    description: "Direct du bord de mer. Ouverture minute. L'eau la plus pure de Cotonou.",
    price: 500,
    image: 'https://picsum.photos/id/102/600/600',
    emoji: '🥥',
    category: 'jus',
    tags: ['Classic', 'Hydratation']
  },
  {
    id: 'ananas-gingembre',
    name: 'Ananas Pressé',
    description: "Ananas pain de sucre + Gingembre qui pique juste ce qu'il faut. Le réveil matin idéal.",
    price: 1000,
    image: 'https://picsum.photos/id/493/600/600',
    emoji: '🍍',
    category: 'jus',
    tags: ['Detox', 'Energy']
  },
  {
    id: 'chawarma-poulet',
    name: 'Chawarma Poulet',
    description: "Le best-seller. Pain maison, sauce blanche secrète, poulet mariné 24h.",
    price: 1500,
    image: 'https://picsum.photos/id/431/600/600',
    emoji: '🌯',
    category: 'food',
    tags: ['Faim de loup', 'Salé']
  },
  {
    id: 'smoothie-rouge',
    name: 'Red Passion',
    description: "Fraise, pastèque et une touche de bissap. La couleur est folle, le goût aussi.",
    price: 1500,
    image: 'https://picsum.photos/id/223/600/600',
    emoji: '🍉',
    category: 'smoothie',
    tags: ['Sweet', 'Chilled']
  },
  {
    id: 'burger-maison',
    name: 'Burger Frutizz',
    description: "Steak haché frais, cheddar fondant, crudités croquantes. Simple et efficace.",
    price: 2500,
    image: 'https://picsum.photos/id/292/600/600',
    emoji: '🍔',
    category: 'food',
    tags: ['Food', 'Gourmand']
  },
  {
    id: 'jus-orange',
    name: 'Orange Pressée',
    description: "Rien que de l'orange. Sans sucre ajouté, sans glace si tu veux. La base.",
    price: 1200,
    image: 'https://picsum.photos/id/824/600/600',
    emoji: '🍊',
    category: 'jus',
    tags: ['Vitamine C', 'Matin']
  },
  {
    id: 'papaye-citron',
    name: 'Papaye Solo',
    description: "Papaye bien mûre avec un trait de citron vert pour relever le tout. Doux et onctueux.",
    price: 1000,
    image: 'https://picsum.photos/id/108/600/600',
    emoji: '🍈',
    category: 'smoothie',
    tags: ['Douceur', 'Digestion']
  },
  {
    id: 'club-sandwich',
    name: 'Club Sandwich',
    description: "Trois étages de bonheur. Poulet, oeuf, tomate, salade, mayo maison.",
    price: 2000,
    image: 'https://picsum.photos/id/30/600/600',
    emoji: '🥪',
    category: 'food',
    tags: ['Lunch', 'Complet']
  },
  {
    id: 'bissap-menthe',
    name: 'Bissap Menthe',
    description: "La recette de la tantie. Fleurs d'hibiscus infusées, menthe fraîche. Rouge intense.",
    price: 500,
    image: 'https://picsum.photos/id/152/600/600',
    emoji: '🌺',
    category: 'jus',
    tags: ['Local', 'Frais']
  }
];
