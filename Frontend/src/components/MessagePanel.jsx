import React, { useRef } from 'react'
import SenderMessage from './SenderMessage'
import { useState} from 'react';
import { IoNotifications, IoChevronBackCircleOutline,
          IoAdd
        } from "react-icons/io5";
import { BsFillSendFill } from "react-icons/bs";
import { FaRegFaceSmileBeam } from "react-icons/fa6";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useDispatch, useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom'
import { serverUrl } from '../main';
import { setSelectedUsers } from '../redux/userSlice';
import EmojiPicker from 'emoji-picker-react'
import ReceiverMessage from './ReceiverMessage';
import axios from 'axios';
import { setMessages } from '../redux/messageSlice';

const MessagePanel = () => {

    let {userData, selectedUser} =  useSelector((state) => state.user);
    
    const [isOpen, setIsOpen] = useState(false);
    let [showEmoji, setShowEmoji]  = useState(false);
    let [ input, setInput] = useState("")
    let [frontendImage, setFrontendImage] = useState("")
    let [backendImage, setBackendImage] = useState("")
    let {messages} = useSelector((state) => state.message)

    let imageRef = useRef(null)

    const defaultImg = `${serverUrl}/public/defaultProfile.jpg`

    let navigate = useNavigate();
    const dispatch = useDispatch();

    let navigateProfile = () =>{
      navigate("/profile")
    }

    const onEmojiClick = (emojiData) => {
      setInput(input + emojiData.emoji)
    }

    const handleImage = (e) => {
    let file = e.target.files[0]
    // console.log(file)
      if(file){
        setBackendImage(file)
        setFrontendImage(URL.createObjectURL(file)) //locally preview
        //takes that raw file binary and create a temporary blob web address
      }
    }

    const handleSendMessage = async (e) => {
      e.preventDefault();
      try {
        if(!input.trim() && !backendImage) return;

        let formData = new FormData();
        formData.append("message", input);
        
        if(backendImage){
          formData.append("image", backendImage);
        }

        setInput("")
        setBackendImage(null)
        setFrontendImage(null)

        let result = await axios.post(`${serverUrl}/api/message/send/${selectedUser._id}`,
          formData,
          {
            withCredentials: true,
            headers: { 'Content-Type': 'multipart/form-data' }
          },
        )
        // console.log(messages)
        dispatch(setMessages([...messages, result.data]))

      } catch (error) {
        console.log("Frontend send message error: ", error);
      }
    }

  return (
    <div className='w-full m-0 p-0 box-border min-h-screen overflow-y-hidden'>
      <div className='flex items-center justify-end gap-3 px-3 py-2 mx-2  overflow-hidden border-b border-gray-300 bg-[radial-gradient(at_50%_10%,rgba(255,74,161,0.15)_0px,transparent_70%),radial-gradient(at_10%_70%,rgba(244,63,143,0.12)_0px,transparent_70%)'>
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
        <div className='flex flex-col w-[96%] h-[87%] justify-between bg-linear-to-t from-rose-100 via-pink-50 to-white rounded-2xl mx-5'>
          <div className='w-full px-5 py-2 flex flex-col justify-between border-b border-gray-300'>
            <div className='flex flex-row gap-3 items-center pb-2 border-b border-gray-300'>
              <IoChevronBackCircleOutline className='w-5 h-5' onClick={() => dispatch(setSelectedUsers(null))}/>
              <div className='flex flex-row gap-2 items-center '>
                <img src={selectedUser?.image || defaultImg} className='w-8 h-8 rounded-full object-cover shadow-sm shadow-gray-500/40 hover:shadow-md' />
                <h2 className='font-semibold text-[14px]'>{selectedUser?.username}</h2>
              </div>
            </div>
          </div>

          

          <div className=' h-[80%] mx-5 mt-3 relative flex flex-col items-start gap-3 overflow-auto'>
            {messages?.map((mes) => {
              return mes.sender == userData._id?(<SenderMessage 
                image={mes.image} message={mes.message} />):
                (<ReceiverMessage image={mes.image} message={mes.message}/>)
            })}
          </div>

          <div className='relative'>
              {showEmoji &&
              <div className='absolute -top-33 right-8'>
                <EmojiPicker height={350} width={280} onEmojiClick={onEmojiClick}/>
              </div>
              }
          </div>

          <img src={frontendImage} className='w-40 absolute bottom-26 right-16' />

          <div className='flex w-full p-4'>
            <form action="" method="post" className='flex w-full flex-row gap-3 mx-8 my-2 justify-center' onSubmit={handleSendMessage}>

              <input type="file" ref={imageRef} accept='image/*' hidden onChange={handleImage}/>

              <button 
                className='w-10 h-9 flex justify-center items-center bg-rose-200 rounded-full p-2 shadow-xl cursor-pointer'
                onClick={() => imageRef.current.click()}
              >
                < IoAdd className='w-5 h-5 text-(--button-dashboard-background)'/>
              </button>

              <div className='flex relative items-center w-[90%]'>
                <input 
                  type="text" 
                  placeholder='Type your message'
                  onChange={(e) => setInput(e.target.value)}
                  value={input}
                  className='w-full outline-none text-[13px] text-gray-700 border shadow-xs shadow-gray-200 ring-1 ring-black/1 px-5 py-2.5 border-gray-200 rounded-2xl bg-white/80'
                />

                <FaRegFaceSmileBeam 
                  className='absolute right-5 text-gray-400 hover:text-(--button-dashboard-background) hover:transition-colors cursor-pointer'
                  onClick={() => setShowEmoji(!showEmoji)}
                />

              </div>

              <button type="submit" className='w-10 flex justify-center items-center cursor-pointer bg-(--button-dashboard-background) p-2 rounded-full hover:shadow-md'>
                <BsFillSendFill className=' text-white'/>
              </button>

            </form>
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
