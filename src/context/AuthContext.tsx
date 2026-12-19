import React, { createContext,  useState } from 'react'


type UserData ={
    username:string;
    email:string;

}
type PageProps = {
    isLogin:null|string,
    setLogin: React.Dispatch<React.SetStateAction<string | null>>
    user:null|UserData
    setuser: React.Dispatch<React.SetStateAction<null|UserData>>
}


export  const AuthContextt = createContext<PageProps|null>(null);

export default function AuthContextProvider({children}:{children:React.ReactNode}) {
 
    // lazy initialization
 const [isLogin,setLogin] = useState<string|null>(()=>localStorage.getItem('userToken'));  
const [user, setuser] = useState<UserData | null>(() => 
  JSON.parse(localStorage.getItem('userData') || 'null')
);
 
 
 return <AuthContextt.Provider  value={{isLogin,setLogin,user ,setuser}}>
        {children}
    </AuthContextt.Provider>
}
