import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { IoSearchSharp } from "react-icons/io5";
import { setSelectedUsers } from '../redux/userSlice';

const serverUrl = import.meta.env.VITE_SERVER_URL;

const ShowFriendPanel = () => {

    let {userData, otherUsers, onlineUsers} = useSelector((state) => state.user)
    let dispatch = useDispatch()
    // console.log(otherUsers)
    // console.log(userData);

    const defaultImg = `${serverUrl}/public/defaultProfile.jpg`
  return (
    <div className='m-0 p-0 min-h-screen'>
        <div className='w-84 h-full bg-white/55 backdrop-blur-xl border border-white/40 shadow-sm   p-2'>
            <div className='w-full h-[30%] flex flex-col  '>
                <div className='  '>
                    <span className='font-bold text-3xl text-slate-700 font-serif'>Hi, </span>
                    <span className='font-bold text-2xl text-black text-shadow-xs'>{userData.username}</span>
                </div>

                <form className='flex justify-center items-center'>
                    <div className='w-[90%] h-7 flex justify-between items-center px-5 my-3 border rounded-xl border-gray-400'>
                        <input 
                            className='text-xs outline-none  [&::-webkit-search-cancel-button]:appearance-none [&::-ms-clear]:hidden'
                            type="search" 
                            placeholder='Search ..'
                        />
                        <div className='text-gray-700'>
                            <IoSearchSharp/>
                        </div>

                    </div>
                </form>

                <div className=''>
                    <h2 className='text-xs text-gray-600 border-b-2 border-gray-200'>Active</h2>
                    
                    <div className='flex p-3 gap-2 overflow-y-auto'>
                        {otherUsers?.map((user) => (
                            onlineUsers?.includes(user._id) &&
                            <div className='relative'>
                                <img src={user.image || defaultImg} className='w-9 h-9 rounded-full object-cover shadow-sm shadow-gray-500/40 transition-all duration-200 hover:scale-105 hover:shadow-md' />
                                <div className='w-3 h-3 bg-green-600 opacity-85 rounded-full absolute bottom-0 -right-1'></div>
                                
                            </div>
                        ))}
                        
                    </div>
                </div>

                <div className=''>
                    <h2 className='text-xs text-gray-600 border-b-2 border-gray-200 mb-1'>Friends</h2>
                    <div className='flex  flex-col gap-2'>
                        {otherUsers?.map((user) => (
                            
                            <div 
                                className='bg-white p-3 w-full min-h-7 flex rounded-2xl gap-3 shadow-md shadow-gray-500/30 transition-all duration-150 hover:scale-101 hover:shadow-pink-300'
                                onClick={() => dispatch(setSelectedUsers(user))}
                                >
                                <img src={user.image} className='w-9 h-9 rounded-full object-cover shadow-sm shadow-gray-500/40 hover:shadow-md' />
                                <div className='flex flex-row justify-between w-full'>
                                    <div>
                                        <h2 className='font-semibold '>{user.username}</h2>
                                        <p className='text-gray-500 text-xs'>Last message</p>
                                    </div>
                                    <div className='text-gray-400 text-xs'>date</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>


        </div>
      
    </div>
  )
}

export default ShowFriendPanel
