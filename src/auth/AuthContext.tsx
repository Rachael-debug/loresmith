import { createContext, useContext } from 'react';

// The provider component lives in ./AuthProvider.tsx (kept separate so React
// Fast Refresh works: a module should export only components or only
// non-components).

export interface User {
    id: string;
    email: string;
};

export interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (token: string, user: User) => void;
    logout: () => void;
    isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth(){
    const context = useContext(AuthContext);
    if (!context) throw new Error ('useAuth must be used within AuthProvider');
    return context
}
