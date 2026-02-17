import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    username: string;
    role: 'admin' | 'client';
}

interface AuthContextType {
    user: User | null;
    login: (username: string, password?: string) => boolean;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    const login = (username: string, password?: string) => {
        if (password === '1234') {
            if (username === 'admin') {
                setUser({ username, role: 'admin' });
                return true;
            } else if (username === 'client') {
                setUser({ username, role: 'client' });
                return true;
            }
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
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
