import React, { createContext, useContext, useState, useEffect } from 'react';
import { Dish } from '../models/Dish';
import { initialMenu } from '../data/mockMenu';

interface MenuContextType {
    dishes: Dish[];
    addDish: (dish: Dish) => void;
    updateDish: (dish: Dish) => void;
    deleteDish: (id: string) => void;
    isLoading: boolean;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const MenuProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Initialization: Load from localStorage or use initialMenu
    useEffect(() => {
        const savedMenu = localStorage.getItem('restaurant_menu');
        if (savedMenu) {
            try {
                setDishes(JSON.parse(savedMenu));
            } catch (e) {
                console.error("Failed to parse saved menu", e);
                setDishes(initialMenu);
            }
        } else {
            setDishes(initialMenu);
        }
        setIsLoading(false);
    }, []);

    // Save to localStorage whenever dishes change
    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem('restaurant_menu', JSON.stringify(dishes));
        }
    }, [dishes, isLoading]);

    const addDish = (dish: Dish) => {
        setDishes(prev => [...prev, dish]);
    };

    const updateDish = (dish: Dish) => {
        setDishes(prev => prev.map(d => d.id === dish.id ? dish : d));
    };

    const deleteDish = (id: string) => {
        setDishes(prev => prev.filter(d => d.id !== id));
    };

    return (
        <MenuContext.Provider value={{ dishes, addDish, updateDish, deleteDish, isLoading }}>
            {children}
        </MenuContext.Provider>
    );
};

export const useMenu = () => {
    const context = useContext(MenuContext);
    if (context === undefined) {
        throw new Error('useMenu must be used within a MenuProvider');
    }
    return context;
};
