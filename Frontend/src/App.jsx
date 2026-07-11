import React from 'react'
import { createBrowserRouter, RouterProvider} from "react-router-dom"
import SignUp from './pages/SignUp.jsx'
import LogIn from './pages/LogIn.jsx'

const router = createBrowserRouter(
  [
    {
      path: "/signup",
      element: <SignUp/>
    },
    {
      path: "/login",
      element: <LogIn/>
    },
  ]
)

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
