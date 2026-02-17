import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order } from '../models/Order';

interface OrderContextType {
    orders: Order[];
    addOrder: (order: Order) => void;
    getUserOrders: (userId: string) => Order[];
    isLoading: boolean;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Initial load from localStorage
    useEffect(() => {
        const savedOrders = localStorage.getItem('restaurant_orders');
        if (savedOrders) {
            try {
                setOrders(JSON.parse(savedOrders));
            } catch (e) {
                console.error("Failed to parse saved orders", e);
                setOrders([]);
            }
        }
        setIsLoading(false);
    }, []);

    // Save to localStorage whenever orders change
    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem('restaurant_orders', JSON.stringify(orders));
        }
    }, [orders, isLoading]);

    const addOrder = (order: Order) => {
        setOrders(prev => [order, ...prev]); // New orders first
    };

    const getUserOrders = (userId: string) => {
        return orders.filter(order => order.userId === userId);
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder, getUserOrders, isLoading }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
};
