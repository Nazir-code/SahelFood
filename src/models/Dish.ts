export interface Dish {
    id: string;
    name: string;
    description: string;
    price: number;
    category: 'entrée' | 'plat' | 'dessert' | 'boisson';
    image: string;
    isAvailable: boolean;
    stock: number;
    timeToPrepare?: number; // In minutes
}
