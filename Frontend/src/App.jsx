import React, { Profiler } from 'react'
import { createBrowserRouter, RouterProvider} from "react-router-dom"
import SignUp from './pages/SignUp.jsx'
import LogIn from './pages/LogIn.jsx'
import Profile from './pages/Profile.jsx'
import Home from './pages/Home.jsx'
import getCurrentUser from './customHooks/getCurrentUser.jsx'
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoutes.jsx'
import getOtherUsers from './customHooks/getOtherUsers.jsx'

const router = createBrowserRouter(
  [

    {
      element: <ProtectedRoute/>,
      children: [
        {
          path: "/",
          element: <Home/>
        },
        {
          path: "/profile",
          element: <Profile/>
        }
      ]
    },
    {
      element: <PublicRoute/>,
      children: [
        {
          path: "/login",
          element: <LogIn/>
        },
        {
          path: "/signup",
          element: <SignUp/>
        }
      ]
    }
  ]
)

function App() {
  getCurrentUser()
  getOtherUsers()

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
