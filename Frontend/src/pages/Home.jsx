import React from 'react'
import SidePanel from '../components/SidePanel'
import ShowFriendPanel from '../components/ShowFriendPanel'
import MessagePanel from '../components/MessagePanel'
import getMessage from '../customHooks/getMessage'

const Dashboard = () => {
  getMessage()
  return (
    <div className='m-0 p-0 flex'>
      <div className='w-full min-h-screen flex overflow-hidden bg-[radial-gradient(at_10%_90%,rgba(255,74,161,0.4)_0px,transparent_50%),radial-gradient(at_100%_90%,rgba(244,63,143,0.5)_0px,transparent_45%)]'>
        <SidePanel/>
        <ShowFriendPanel/>
        <MessagePanel/>
      </div>
    </div>
  )
}

export default Dashboard
