import { useState, type ReactNode } from 'react';
import { AuthContext, type User } from './AuthContext';

function readStoredSession(): { token: string; user: User } | null {
    const storedToken = sessionStorage.getItem('token');
    const storedUser = sessionStorage.getItem('user');
    if (!storedToken || !storedUser) return null;
    return { token: storedToken, user: JSON.parse(storedUser) };
}

export function AuthProvider({ children }: { children: ReactNode }) {
    // Read the stored session synchronously on first render, so there is no
    // render where a logged-in user looks logged out.
    const [user, setUser] = useState<User | null>(() => readStoredSession()?.user ?? null);
    const [token, setToken] = useState<string | null>(() => readStoredSession()?.token ?? null);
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
