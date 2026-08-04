import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from "../hook/useAuth.js";


const Protected = ({children}) => {
    const{user,loading}=useAuth()
  

   if (loading) {
    return (
      <h1>Loading.....</h1>
    );
  }
  if(!user){
    if (!user) {
    return <Navigate to="/login" replace />;
  }
  }
  return children 
}

export default Protected