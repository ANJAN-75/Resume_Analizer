import {  createContext,useState,useEffect } from "react";
import { getMe } from "./service/auth.api";
export const AuthContex=createContext()

export const AuthProvider=({children})=>{
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    useEffect(()=>{
        const getAndSetUser=async()=>{
            const data=await getMe()
            setUser(data.user)
            setLoading(false)
        }
        getAndSetUser()
    },[])

    return (
        <AuthContex.Provider value={{user,setUser,loading,setLoading}}>
            {children}
        </AuthContex.Provider>
    )
}