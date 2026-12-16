import React from 'react'
// import defaultProfile from '../assets/defaultProfile.jpg'
import { FaCamera, FaUpload } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { IoChevronBackCircleOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useRef } from 'react';
import { setUserData } from '../redux/userSlice';
import axios from 'axios';

const serverUrl = import.meta.env.VITE_SERVER_URL;

function Profile() {

  let {userData} = useSelector((state) => state.user);
  const navigate = useNavigate()

  // console.log(userData)
  // const defaultImg = `${serverUrl}/public/defaultProfile.jpg`

  // const getProfileImage = (img) => {
  //   if(!img || img === "defaultProfile.jpg") return defaultImg;
  //   if(img.startsWith("http") || img.startsWith("blob:")) return img;

  //   return `${serverUrl}/public/${img}`;
  // }

  let [frontendImage, setFrontendImage] = useState(userData.image)
  let [backendImage, setBackendImage] = useState(null)

  let imageRef = useRef(null);
  let [name, setName] = useState(userData.name || "")
  let [location, setlocation] = useState(userData.location || "")
  let [bio, setBio] = useState(userData.bio || "")

  let [loading, setLoading] = useState(false)

  let dispatch = useDispatch();

  const handleImage = (e) => {
    let file = e.target.files[0]
    console.log(file)
    if(file){
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file)) //locally preview
      //takes that raw file binary and create a temporary blob web address
    }
  }
  const handleProfile = async (e) =>{
    e.preventDefault(); //prevent unnecessary refresh
    setLoading(true)
    try {

      let formData = new FormData()
      formData.append("name", name) //key-value pair
      formData.append("location", location)
      formData.append("bio", bio)

      let fileFromInput = imageRef.current?.files[0]
      let fileToSend = backendImage || fileFromInput;

      if(fileToSend){
        formData.append("image", fileToSend)
      }
      

      let result = await axios.put(`${serverUrl}/api/user/profile`,formData
      ,{
        withCredentials: true,
        headers: {
        "Content-Type": "multipart/form-data",
        }
      })

      // console.log(result)
   
      dispatch(setUserData(result.data));

      setLoading(false);

      // userData.isProfileSet(true);

      navigate("/")

    } catch (error) {
      setLoading(false)
      console.log("Error in handling Profile", error)
    }
  }
  return (
    <div className='w-[100] min-h-screen bg-[#FFF4FA] flex justify-center items-center relative'>
      <div 
        className='absolute top-6 left-6 flex justify-center items-center gap-1 cursor-pointer hover:scale-105 hover:transition-all ease-in-out'
        onClick={()=> navigate('/')}
        >
        <IoChevronBackCircleOutline className='w-6 h-6 text-[#EA4C89]'/>
        <p className='text-base  text-[#EA4C89] tracking-tight'>
          Back
        </p>
      </div>
      <div className='min-h-122 w-[60%] flex flex-row bg-slate-50 border-t-25 border-[#EA4C89] rounded-xl shadow-xl'>
        <div className='w-[33%] flex gap-4 flex-col justify-center items-center bg-white rounded-r-3xl'>
          <div className='w-35 h-35 rounded-full  border-3 border-[#EA4C89] p-1 overflow-hidden'>
            <div className='relative overflow-hidden w-full h-full z-10'>
               <img src={frontendImage} alt="avatar" className='h-full rounded-full' />
                <FaCamera className='absolute w-6 h-6 text-pink-950 top-24 left-25 '/>
            </div>
          </div>
          <button
             className='font-light text-sm border-[#EA4C89] rounded-2xl py-1 px-5 border-2 hover:cursor-pointer hover:text-white hover:bg-[#EA4C89] hover:scale-105 transition-all duration-75 ease-in '
              onClick={() => imageRef.current.click()}
             >
              Upload Photo
          </button>
        </div>

        <div className='w-[67%] bg-slate-50 p-4 flex flex-col gap-4 '>
          <div className='flex flex-col gap-1'>
            <p className='text-left font-extralight text-shadow-2xs text-l border-l-5 pl-2 border-l-pink-900 italic'>Take your next Step!</p>
            <h1 className='text-center font-bold text-3xl tracking-tight pl-6 text-shadow-2xs text-gray-700 '>Setup your Profile</h1>
          </div>

          <form onSubmit={handleProfile} className="mx-10 flex flex-col gap-3 ">
            <input type="file" ref={imageRef} accept='image/*' hidden onChange={handleImage}/>
            <div>
              <label htmlFor="name" className='text-sm font-bold tracking-tight text-pink-600 pl-1.5'>Full Name</label>
              <input 
                    className="w-full outline-none text-sm rounded-xl bg-white py-1 px-2 text-zinc-700 placeholder-zinc-500 " 
                    type="text" 
                    placeholder="Full Name" 
                    name="name"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
               />
            </div>
            <div>
              <label htmlFor="username" className='text-sm font-bold tracking-tight text-pink-600 pl-1.5'>Username</label>
              <input 
                    className="w-full outline-none text-sm rounded-xl bg-zinc-200 py-1 px-2 text-zinc-700 placeholder-zinc-500  select-none" 
                    type="text" 
                    value={userData?.username} 
                    name="username"
                    readOnly
               />
            </div>
            <div>
              <label htmlFor="email" className='text-sm font-bold tracking-tight text-pink-600 pl-1.5'>Email</label>
              <input 
                    className="w-full outline-none text-sm rounded-xl bg-zinc-200 py-1 px-2 text-zinc-700 placeholder-zinc-500 select-none" 
                    type="email" 
                    value={userData?.email} 
                    name="email"
                    readOnly
               />
            </div>
            <div>
              <label htmlFor="location" className='text-sm font-bold tracking-tight text-pink-600 pl-1.5'>Location</label>
              <input 
                    className="w-full outline-none text-sm rounded-xl bg-white py-1 px-2 text-zinc-700 placeholder-zinc-500 " 
                    type="text" 
                    placeholder="location"
                    onChange={(e) => setlocation(e.target.value)} 
                    name="location"
                    value={location}
               />
            </div>
            <div>
              <label htmlFor="bio" className='text-sm font-bold tracking-tight text-pink-600 pl-1.5'>Bio</label>
              <textarea 
                name="bio"
                className="w-full resize-none outline-none text-sm rounded-xl bg-white py-2 px-3 text-zinc-700 placeholder-zinc-500" 
                rows="3"
                onChange={(e) => setBio(e.target.value)}
                placeholder='Howzz the Josh .... High Sir!!'
                value={bio}
              ></textarea>
            </div>

            <div className='flex justify-center items-center'>
              <input 
                type="submit" 
                value={
                  loading? "Saving.." : "Complete Profile"
                }
                disabled={loading}
                className="w-[60%] my-2 font-semibold text-white tracking-wide py-2 rounded-xl cursor-pointer
                                bg-linear-to-r from-[#DF5E7A] to-[#4E52C9] 
                                shadow-lg shadow-purple-500/20
                                transition-all duration-300 ease-in-out
                                hover:opacity-95 hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-px
                                active:scale-[0.98] active:translate-y-0" 
              />
            </div>
    
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile
