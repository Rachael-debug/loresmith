import {Navigate} from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { type ReactNode } from 'react';

export default function ProtectedRoute({children}:{children: ReactNode}){
    const {token, isLoading} = useAuth();

    if(isLoading) return <p>Loading</p>;

    if (!token) return <Navigate to='/login' replace/>;

    return<>{children}</>
}