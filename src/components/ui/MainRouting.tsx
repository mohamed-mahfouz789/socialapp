import React from 'react'
import { Navigate } from 'react-router-dom';

export default function MainRouting({children}:{children:React.ReactNode}) {

    const istoken = localStorage.getItem('userToken');
    if(istoken)
          return <Navigate to={'/Feed'}></Navigate>
    else
        return children;
}
