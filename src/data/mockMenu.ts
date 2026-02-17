import { Dish } from '../models/Dish';

export const initialMenu: Dish[] = [
    {
        id: '1',
        name: 'Kilimishi Maison',
        description: 'Fines tranches de bœuf séchées au soleil, enrobées de poudre de cacahuète et d\'épices traditionnelles du Niger. Un incontournable croustillant.',
        price: 2500,
        category: 'entrée',
        image: 'https://images.unsplash.com/photo-1599923262651-ed9828234301?auto=format&fit=crop&q=80&w=2000', // Spicy meat
        isAvailable: true,
        stock: 20,
        timeToPrepare: 5
    },
    {
        id: '2',
        name: 'Kopto (Salade de Moringa)',
        description: 'Feuilles de Moringa fraîches cuites à la vapeur, mélangées à de la poudre de cacahuète, des oignons croquants et une pointe de piment.',
        price: 2000,
        category: 'entrée',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=2070', // Green salad
        isAvailable: true,
        stock: 15,
        timeToPrepare: 10
    },
    {
        id: '3',
        name: 'Riz Gras au Bœuf',
        description: 'Riz savoureux mijoté dans une sauce tomate riche avec des morceaux de bœuf tendres, des carottes, du chou et des épices locales.',
        price: 3500,
        category: 'plat',
        image: 'https://images.unsplash.com/photo-1512058560366-cd242d45869d?auto=format&fit=crop&q=80&w=2000', // Fried rice meat
        isAvailable: true,
        stock: 25,
        timeToPrepare: 20
    },
    {
        id: '4',
        name: 'Dambou Traditionnel',
        description: 'Couscous de céréales locales cuit à la vapeur avec des feuilles de Moringa, servi avec une sauce tomate épicée et de la viande.',
        price: 3000,
        category: 'plat',
        image: 'https://images.unsplash.com/photo-1541518763669-279f00ed59ae?auto=format&fit=crop&q=80&w=2000', // Couscous dish
        isAvailable: true,
        stock: 12,
        timeToPrepare: 25
    },
    {
        id: '5',
        name: 'Dounguiri (Mijoté de Haricots)',
        description: 'Mijoté de haricots locaux onctueux, parfumé à l\'huile de palme ou beurre blanc, servi avec du pain ou du riz.',
        price: 2500,
        category: 'plat',
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=2071', // Bean stew
        isAvailable: true,
        stock: 18,
        timeToPrepare: 15
    },
    {
        id: '6',
        name: 'Masa Délicieux',
        description: 'Galettes de riz fermenté, dorées à la poêle, à la fois moelleuses et légèrement acidulées. Servies avec du piment Yaji.',
        price: 1500,
        category: 'plat',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1981', // Flatbreads
        isAvailable: true,
        stock: 30,
        timeToPrepare: 12
    },
    {
        id: '7',
        name: 'Dégué au Lait Frais',
        description: 'Couscous de mil servi dans un yaourt onctueux et sucré, parfumé à la vanille ou à la fleur d\'oranger.',
        price: 1500,
        category: 'dessert',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1974', // Creamy dessert
        isAvailable: true,
        stock: 20,
        timeToPrepare: 5
    },
    {
        id: '8',
        name: 'Jus de Bissap Royal',
        description: 'Infusion rafraîchissante de fleurs d\'hibiscus rouge, parfumé à la menthe fraîche et au sucre.',
        price: 1000,
        category: 'boisson',
        image: 'https://images.unsplash.com/photo-1544145945-f904253db0ad?auto=format&fit=crop&q=80&w=1974', // Red drink
        isAvailable: true,
        stock: 50,
        timeToPrepare: 5
    },
    {
        id: '9',
        name: 'Jus de Bouye (Baobab)',
        description: 'Boisson onctueuse et riche à base de pulpe de fruit de baobab, naturellement vitaminée et savoureuse.',
        price: 1000,
        category: 'boisson',
        image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=1974', // White smooth drink
        isAvailable: true,
        stock: 45,
        timeToPrepare: 5
    }
];
