import React from 'react'
import { Navigate } from 'react-router-dom';

export default function ProtectedRoutes({children}:{children:React.ReactNode}) {

    const istoken = localStorage.getItem('userToken');
    if(istoken)
        return children;
    else
        return <Navigate to={'/'}></Navigate>
}

