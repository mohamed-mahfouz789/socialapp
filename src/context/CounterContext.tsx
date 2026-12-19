import React, { createContext, useState } from 'react'

type countercontextType={counter: number; increase:()=>void;}
export const counterContext =createContext<countercontextType | null>(null)

export default function CounterContextProvider({ children}:{children: React.ReactNode}) {

const [counter,setcounter] = useState<number>(0)

    function increase()
    {
        setcounter(counter + 1)
    }
return <counterContext.Provider value={{counter,increase}}>
    {children}
</counterContext.Provider>
}
