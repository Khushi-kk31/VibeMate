import React, { Profiler } from 'react'
import { createBrowserRouter, RouterProvider} from "react-router-dom"
import SignUp from './pages/SignUp.jsx'
import LogIn from './pages/LogIn.jsx'
import Profile from './pages/Profile.jsx'
import Home from './pages/Home.jsx'
import getCurrentUser from './customHooks/getCurrentUser.jsx'
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoutes.jsx'
import getOtherUsers from './customHooks/getOtherUsers.jsx'
import { useEffect } from 'react'
import {io} from "socket.io-client"
import { useDispatch, useSelector } from 'react-redux'
import { setOnlineUsers, setSocket } from './redux/userSlice.js'
const serverUrl = import.meta.env.VITE_SERVER_URL;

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
  let {userData, socket, onlineUsers} = useSelector(state => state.user)
  let dispatch = useDispatch()

  useEffect(() => {
    if(userData){
      const socketio = io(`${serverUrl}`, {
      query : {
        userId : userData?._id
      }
    })
    //save to redux
    dispatch(setSocket(socketio))
    socketio.on("getOnlineUsers", (users)=>{
      dispatch(setOnlineUsers(users))
    })
    return () => {
      socketio.close()
      dispatch(setSocket(null))
    }
    }
    else{
      if(socket){
        socket.close()
        dispatch(setSocket(null))
      }
    }
  }, [userData])

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
