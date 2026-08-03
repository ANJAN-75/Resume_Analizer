import React from 'react'
import { RouterProvider } from 'react-router'
import {router} from "./app.routes.jsx"
import { AuthProvider } from './features/auth/auth.contex.jsx'
const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  )
}

export default App