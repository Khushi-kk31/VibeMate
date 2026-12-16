import React from 'react'
const serverUrl = import.meta.env.VITE_SERVER_URL;

const SenderMessage = ({image, message, onImageLoad}) => {

    const defaultImg = `${serverUrl}/public/defaultProfile.jpg`
    
  return (
  
    <div className=" max-w-xs px-4 py-2.5 rounded-2xl rounded-br-none w-fit text-white text-[14px] font-medium bg-linear-to-tr from-pink-400 to-(--button-dashboard-background) border border-white/20 shadow-gray-300 shadow-md self-end">
        {image &&         
          <img src={image} onLoad={onImageLoad} className='w-35 py-1.5 rounded-2xl'/>
        }
        {
          message && <span>{message}</span>
        }
    </div>

  )
}

export default SenderMessage
