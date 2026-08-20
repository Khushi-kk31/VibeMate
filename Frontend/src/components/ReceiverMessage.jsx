import React from 'react'
import { serverUrl } from '../main'

const ReceiverMessage = () => {

    const defaultImg = `${serverUrl}/public/defaultProfile.jpg`
  return (
     <div className="h-auto max-w-xs px-4 py-2.5 rounded-2xl rounded-bl-none w-fit text-black/80 text-[14px] font-medium bg-linear-to-tr from-white/20 to-rose-100 border border-white/20 shadow-gray-300 shadow-md ">
        <img src={defaultImg} className='w-35 py-1.5 rounded-2xl'/>
        <span>Hii </span>
    </div>
  )
}

export default ReceiverMessage
