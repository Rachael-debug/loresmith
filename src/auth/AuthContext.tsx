import { createContext, useContext, useState, type ReactNode } from 'react';


interface User {
    id: string;
    email: string;
};

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (token: string, user: User) => void;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    // Read the stored session synchronously on first render, so there is no
    // render where a logged-in user looks logged out.
    const [user, setUser] = useState<User | null>(() => {
        const storedToken = sessionStorage.getItem('token');
        const storedUser = sessionStorage.getItem('user');
        return storedToken && storedUser ? JSON.parse(storedUser) : null;
    });
    const [token, setToken] = useState<string | null>(() => {
        const storedToken = sessionStorage.getItem('token');
        const storedUser = sessionStorage.getItem('user');
        return storedToken && storedUser ? storedToken : null;
    });
    const isLoading = false;

    function login(newToken: string, newUser: User){
        sessionStorage.setItem('token', newToken);
        sessionStorage.setItem('user', JSON.stringify(newUser));
        setToken(newToken);
        setUser(newUser);
    }

    function logout(){
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        setToken(null);
        setUser(null);
    }

    return(
        <AuthContext.Provider value={{user, token, login, logout, isLoading}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    const context = useContext(AuthContext);
    if (!context) throw new Error ('useAuth must be used within AuthProvider');
    return context
}