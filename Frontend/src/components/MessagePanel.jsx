import React from 'react'
import { useState} from 'react';
import { IoNotifications, IoChevronBackCircleOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useDispatch, useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom'
import { serverUrl } from '../main';
import { setSelectedUsers } from '../redux/userSlice';

const MessagePanel = () => {

    let {userData, selectedUser} =  useSelector((state) => state.user);
    
    const [isOpen, setIsOpen] = useState(false);

    const defaultImg = `${serverUrl}/public/defaultProfile.jpg`

    let navigate = useNavigate();
    const dispatch = useDispatch();

    let navigateProfile = () =>{
      navigate("/profile")
    }

  return (
    <div className='w-full m-0 p-0 box-border min-h-screen'>
      <div className='flex items-center justify-end gap-3 px-3 py-2 mx-2 border-b border-gray-300 bg-[radial-gradient(at_50%_10%,rgba(255,74,161,0.15)_0px,transparent_70%),radial-gradient(at_10%_70%,rgba(244,63,143,0.12)_0px,transparent_70%)'>
        <IoNotifications/>
        <div 
          className='relative flex flex-row items-center gap-2 border shadow-xl shadow-gray-100 ring-1 ring-black/1 px-3 py-1 border-gray-200 rounded-3xl bg-white/80'
          onClick={() => setIsOpen(!isOpen)}
          >
          <img src={userData.image} className='w-9 h-9 rounded-full object-cover border-2 border-white ring-2 ring-gray-100 shadow-sm' /> 
          <div className='flex flex-col min-w-0'>
            <h2 className='text-sm font-semibold text-gray-800 truncate'>{userData.username}</h2>
            <p className='text-[11px] text-gray-500 truncate'>{userData.email}</p>
          </div>
          <RiArrowDropDownLine />
          {isOpen && (
            <div className="absolute top-10 right-0 mt-2 w-56 origin-top-right rounded-xl bg-white border border-gray-100 shadow-xl ring-1 ring-black/5 focus:outline-hidden">
              
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">Signed in as</p>
                <p className="text-xs font-semibold text-gray-600 truncate">{userData.email}</p>
              </div>

              
              <div className="p-1.5 space-y-0.5">
                <button className="flex w-full items-center px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  Your Profile
                </button>
                <button className="flex w-full items-center px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  onClick={() => {navigate("/profile")}}
                >
                  Account Settings
                </button>
              </div>

              
            </div>
          )}
        </div>
      </div>

      {selectedUser && 
        <div className='flex flex-row w-[96%] h-[87%] bg-linear-to-t from-rose-100 via-pink-50 to-white rounded-2xl mx-5'>
        <div className='w-full px-5 py-2 flex flex-col justify-between border-b border-gray-300'>
          <div className='flex flex-row gap-3 items-center pb-2 border-b border-gray-300'>
            <IoChevronBackCircleOutline className='w-5 h-5' onClick={() => dispatch(setSelectedUsers(null))}/>
            <div className='flex flex-row gap-2 items-center '>
              <img src={selectedUser?.image || defaultImg} className='w-8 h-8 rounded-full object-cover shadow-sm shadow-gray-500/40 hover:shadow-md' />
              <h2 className='font-semibold text-[14px]'>{selectedUser?.username}</h2>
            </div>
          </div>
        </div>
      </div>
      }

      {!selectedUser && 
        <div className='flex justify-center items-center'>
          Welcome, Start Chatting!
        </div>
      }
    </div>
  )
}

export default MessagePanel
