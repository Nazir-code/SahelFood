import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    id: string;
    username: string;
    role: 'admin' | 'client';
    balance: number;
    password?: string; // Stored only in long-term storage
}

interface AuthContextType {
    user: User | null;
    login: (username: string, password?: string) => boolean;
    register: (username: string, password?: string) => boolean;
    logout: () => void;
    isAuthenticated: boolean;
    deductFromBalance: (amount: number) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const savedSession = localStorage.getItem('sahel_food_session');
        return savedSession ? JSON.parse(savedSession) : null;
    });

    const [allUsers, setAllUsers] = useState<User[]>(() => {
        const savedUsers = localStorage.getItem('sahel_food_users');
        if (savedUsers) {
            return JSON.parse(savedUsers);
        }
        // Default admin account
        return [{ id: 'ADM-001', username: 'admin', role: 'admin', balance: 1000000, password: '1234' }];
    });

    // Persist session
    useEffect(() => {
        if (user) {
            localStorage.setItem('sahel_food_session', JSON.stringify(user));
        } else {
            localStorage.removeItem('sahel_food_session');
        }
    }, [user]);

    // Persist all users
    useEffect(() => {
        localStorage.setItem('sahel_food_users', JSON.stringify(allUsers));
    }, [allUsers]);

    const register = (username: string, password?: string) => {
        if (allUsers.find(u => u.username === username)) return false;

        const newUser: User = {
            id: `CLI-${Math.floor(1000 + Math.random() * 9000)}`,
            username,
            role: 'client',
            balance: 100000, // Starting balance for testing
            password: password || '1234'
        };

        setAllUsers(prev => [...prev, newUser]);
        return true;
    };

    const login = (username: string, password?: string) => {
        const foundUser = allUsers.find(u => u.username === username && u.password === (password || '1234'));
        if (foundUser) {
            // Don't store password in session
            const { password: _, ...sessionUser } = foundUser;
            setUser(sessionUser as User);
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    const deductFromBalance = (amount: number): boolean => {
        if (!user || user.balance < amount) return false;

        const updatedUser = { ...user, balance: user.balance - amount };
        setUser(updatedUser);

        // Update in all users list as well
        setAllUsers(prev => prev.map(u =>
            u.id === user.id ? { ...u, balance: u.balance - amount } : u
        ));

        return true;
    };

    return (
        <AuthContext.Provider value={{
            user,
            login,
            register,
            logout,
            isAuthenticated: !!user,
            deductFromBalance
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
