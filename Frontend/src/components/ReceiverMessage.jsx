import React from 'react'
import { serverUrl } from '../main'

const ReceiverMessage = ({image, message}) => {

    const defaultImg = `${serverUrl}/public/defaultProfile.jpg`
  return (
     <div className="h-auto max-w-xs px-4 py-1.5 flex gap-1 rounded-2xl rounded-bl-none w-fit text-black/80 text-[14px] font-medium bg-linear-to-tr from-[#E9E9EA] to-white border border-white/20 shadow-gray-300 shadow-md ">
        {image && <img src={image} className='w-35 py-1.5 rounded-2xl'/>}
       {message && <span> {message} </span>}
    </div>
  )
}

export default ReceiverMessage
