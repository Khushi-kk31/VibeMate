import React from 'react'
import logo from '../assets/favicon7.png'
import { RiDashboardFill } from "react-icons/ri";
import { IoIosHeart, IoMdShareAlt } from "react-icons/io";
import { MdBlockFlipped, MdGroups, MdOutlineSupportAgent} from "react-icons/md";
import { IoSettingsSharp } from "react-icons/io5";
import { BiLogOut } from "react-icons/bi";
import { TbLayoutSidebarRight } from "react-icons/tb";
import {useState} from 'react'
import axios from 'axios';
import { serverUrl } from '../main';
import { useDispatch } from 'react-redux';
import { setOtherUsers, setUserData } from '../redux/userSlice';


const SidePanel = () => {
  let [open, setOpen] = useState(false);
  let dispatch = useDispatch()

  let handleLogout = async () => {
    try {
      let result = await axios.get(`${serverUrl}/api/auth/logout`,
        {withCredentials:true}
      )
      dispatch(setUserData(null))
      dispatch(setOtherUsers(null))
    } catch (error) {
      console.log(error);
    }

  }

  return (
    <div className='m-0 p-0'>
      <div className={`min-h-screen  ${(open)? 'w-36' : 'w-13'} flex flex-col ${open? '' : 'items-center'} bg-zinc-50`}>
        <div className={`flex `}>
            <img 
                src={logo}
                className='w-8 m-4'
            />
            
        </div>

        <div 
          onClick={() => setOpen(!open)}
          className='text-gray-700 relative group hover:bg-white p-2 rounded-full hover:shadow-md'>
          <TbLayoutSidebarRight className='h-5 w-6'/>
          <span 
            className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-normal rounded-xl text-xs text-slate-900 tracking-tight absolute left-12 top-1 group-hover:scale-100'>
              {(open)? "close" : "open"} 
            </span>
        
        </div>

        <div className='flex gap-4 flex-col justify-center items-center mt-10 text-gray-700'>
            <div className='group flex flex-col gap-2 items-center relative'>
                <div className=' hover:shadow-[0px_0px_6px_1px_var(--button-dashboard-background)] hover:text-(--button-dashboard-background) rounded-full p-2 transition-colors hover:ease-in-out'>
                  <RiDashboardFill className='h-5 w-6' />
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Dashboard</span>
            </div>
            <div className='group flex flex-col gap-2 items-center relative'>
                <div className='hover:shadow-[0px_0px_6px_1px_var(--button-dashboard-background)]  hover:text-(--button-dashboard-background) rounded-full p-2 transition-colors hover:ease-in-out'>
                  <IoIosHeart className='h-5 w-6'/>
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Friends</span>
            </div>
            <div className='group flex flex-col gap-2 items-center relative'>
                <div className='hover:shadow-[0px_0px_6px_1px_var(--button-dashboard-background)]  hover:text-(--button-dashboard-background) rounded-full p-2 transition-colors hover:ease-in-out'>
                  <MdBlockFlipped className='h-5 w-6'/>
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Blocked</span>
            </div>
            <div className='group flex flex-col gap-2 items-center relative'>
                <div className='hover:shadow-[0px_0px_6px_1px_var(--button-dashboard-background)]  hover:text-(--button-dashboard-background) rounded-full p-2 transition-colors hover:ease-in-out'>
                  <MdGroups className='h-5 w-6'/>
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Groups</span>
            </div>
            <div className='group flex flex-col gap-2 items-center relative'>
                <div className='hover:shadow-[0px_0px_6px_1px_var(--button-dashboard-background)]  hover:text-(--button-dashboard-background) rounded-full p-2 transition-colors hover:ease-in-out'>
                  <IoMdShareAlt className='h-5 w-6'/>
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Invite</span>
            </div>
            <div className='group flex flex-col gap-2 items-center relative'>
                <div className='hover:shadow-[0px_0px_6px_1px_var(--button-dashboard-background)]  hover:text-(--button-dashboard-background) rounded-full p-2 transition-colors hover:ease-in-out'>
                  <MdOutlineSupportAgent className='h-5 w-6'/>
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Support</span>
            </div>
            
        </div>

        <div className='flex gap-3 flex-col items-center mt-30 text-gray-700'>
            <div className='group flex flex-col gap-2 items-center relative'>
                <div className='group-hover:bg-white hover:shadow-md rounded-full p-2 transition-colors hover:ease-in-out'>
                  <IoSettingsSharp className='h-5 w-6'  />
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Settings</span>
            </div>
            <div
               className='group flex flex-col gap-2 items-center relative'
              onClick={handleLogout}
              >
                <div className='group-hover:bg-red-500 hover:text-white hover:shadow-2xl rounded-full p-2 transition-colors hover:ease-in-out'>
                  <BiLogOut className='h-5 w-6' />
                </div>
                <span className='scale-0 shadow-md bg-zinc-100 px-2.5 py-1.5 font-medium rounded-xl text-xs text-slate-700 tracking-tight absolute left-12  group-hover:scale-100'>Logout</span>
            </div>
            
            
        </div>
      </div>
    </div>
  )
}

export default SidePanel
