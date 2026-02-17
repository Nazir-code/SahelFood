export interface OrderItem {
    dishId: string;
    name: string;
    quantity: number;
    price: number;
}

export interface Order {
    id: string;
    userId: string;
    username: string;
    date: string;
    items: OrderItem[];
    total: number;
    status: 'payé' | 'en cours' | 'annulé' | 'livré';
}
