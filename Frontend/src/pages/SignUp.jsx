import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

const serverUrl = import.meta.env.VITE_SERVER_URL;

const images = [
  "/signup/hero1.png",
  "/signup/hero4.png",
  "/signup/hero3.png",
  "/signup/hero2.jpg",
]

function SignUp() {

  let navigate = useNavigate();

  let [currentIndex, setCurrentIndex] = useState(0);
  let [showPassword, setShowPassword] = useState(false);

  let [username, setUsername] = useState('');
  let [email, setEmail] = useState('');
  let [password, setPassword] = useState('');
  let [loading, setLoading] = useState(false);
  let [err, setErr] = useState("");
  let dispatch = useDispatch();

  
  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let result = await axios.post(`${serverUrl}/api/auth/signup`,{
        username, email, password
      },{withCredentials: true}) 
      
      dispatch(setUserData(result.data));

      navigate('/profile');
      
      setLoading(false);
      setErr("");
    } catch ( error) {
      // console.log(error);
      
      const serverErrorMessage = error.response?.data?.message || error.response?.data?.error;
      setErr(serverErrorMessage);
      console.log("Full Error Object:", error.response?.data);
      setLoading(false);
    }
  }

  const handleGoogleSignup = () => {
    window.location.href = "http://localhost:8000/api/auth/google/signup"
  }

  useEffect(() => {
     const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % images.length;
        // console.log("Current Loop Index is:", nextIndex); // Double check state updates in console
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [])

  return (
    <div className="min-h-screen relative flex items-center justify-center p-0 m-0">

      {/* Background Setting */}
      <div className="absolute inset-0 flex -z-10 w-full h-full">
        <div className="flex-3 h-full bg-tutorial-bg-left"></div>
        <div className="flex-2 h-full bg-tutorial-bg-right"></div>
      </div>

      <img className='fixed w-44 -top-20 -right-20 pointer-events-none' src="/signup/whiteDotGrid.png" />
      <img className='fixed w-44 -bottom-26 -right-3 pointer-events-none' src="/signup/whiteDotGrid.png" />
      <img className='fixed w-44 -top-10 -left-10 pointer-events-none' src="/signup/blackDotGrid.png" />
      <img className='fixed w-44 -bottom-26 -left-20 pointer-events-none' src="/signup/blackDotGrid.png" />

      {/* Upper Panel */}
      <div className="w-full max-w-4xl min-h-125 bg-white flex flex-col md:flex-row rounded-4xl overflow-hidden shadow-2xl z-10">
          {/* Left Panel */}
          <div className="w-1/2 min-h-87  relative flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center">
              {images.map((src, index) => (
                <img 
                  key={src + index}
                  src={src}
                  alt={`Slide ${index}`}
                  className={`slide-img absolute w-full h-full object-cover ${
                    index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Panel */}
          <div className="md:w-1/2 w-full m-6 p-5 md:p-12 flex flex-col bg-white">
              <h1 className="font-extrabold text-3xl text-tutorial-bg-right mb-7 tracking-tight">
                Welcome to <span>VibeMate</span>
              </h1>
              
              {err && <p className='text-red-500 mb-3 font-medium tracking-tighter text-sm text-center'>{err}</p>}

              <form onSubmit={handleSignUp} className="w-full flex flex-col gap-4 justify-center items-center">
                <div className="w-full h-4 flex items-center gap-3 p-3.5 border-2 border-zinc-300  rounded-xl focus-within:border-tutorial-bg-right transition-colors ">
                  <img className="w-4 h-4 " src="/signup/contact.png" alt="user icon" />
                  <input 
                    className="w-full outline-none text-sm bg-transparent text-zinc-700 placeholder-zinc-500 select-none" 
                    type="text" 
                    placeholder="Username" 
                    name="username" 
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="w-full  h-4 flex items-center gap-3 p-3.5 border-2 border-zinc-300 rounded-xl focus-within:border-tutorial-bg-right transition-colors ">
                  <img className="w-4 h-4 " src="/signup/email.png" alt="user icon" />
                  <input 
                    className="w-full outline-none text-sm bg-transparent text-zinc-700 placeholder-zinc-500" 
                    type="email" 
                    placeholder="Email" 
                    name="email"
                    onChange={(e) => setEmail(e.target.value)} 
                  />
                </div>
                <div className="w-full  h-4 flex items-center gap-3 p-3.5 border-2 border-zinc-300 rounded-xl focus-within:border-tutorial-bg-right transition-colors ">
                  <img className="w-4 h-4 " src="/signup/password.png" alt="user icon" />
                  <input 
                    className="w-full outline-none text-sm bg-transparent text-zinc-700 placeholder-zinc-500" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Password" 
                    name="password"
                    onChange={(e) => setPassword(e.target.value)} 
                  />
                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='w-5 h-4'
                  >
                    {(showPassword)? (
                      <img src="/signup/eyeClose.png" />
                      ):(
                      <img src="/signup/eyeOpen.png"/>
                    )}
                  </button>
                </div>

                <button 
                  type="submit" 
                  className="w-[90%] mt-4 font-semibold text-white tracking-wide py-2 rounded-xl cursor-pointer
                            bg-linear-to-r from-[#DF5E7A] to-[#4E52C9] 
                            shadow-lg shadow-purple-500/20
                            transition-all duration-300 ease-in-out
                            hover:opacity-95 hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-px
                            active:scale-[0.98] active:translate-y-0"
                  disabled={loading}
                >
                  {loading? "Loading..":"Sign Up"}
                </button>

                <div className="text-center text-sm text-zinc-500 mt-2 block">
                  Already have an account?{" "}
                  <span onClick={() => navigate('/login')} className="text-blue-600 font-semibold transition-all cursor-pointer">
                    Login
                  </span>
                </div>
              </form>

              <div className="flex items-center my-6 w-full">
                <div className="flex-1 border-t border-zinc-200"></div>
                <span className="px-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  OR
                </span>
                <div className="flex-1 border-t border-zinc-200"></div>
              </div>

              <div className='flex items-center justify-center gap-6 w-full'>
                  <button
                  type='button'
                  onClick={handleGoogleSignup}
                  className='flex items-center justify-center gap-2  h-10 px-2.5 border-zinc-800 rounded-2xl
                  shadow-sm cursor-pointer hover:border-zinc-600 hover:shadow-md text-[13px]'
                  >
                    <img className='w-4 h-4' src="/signup/google.png"/>
                    Sign up with Google
                  </button>
                  <button
                  type='button'
                  className='flex items-center justify-center gap-3 h-10 px-4 border-zinc-800 rounded-2xl
                  shadow-sm cursor-pointer hover:border-zinc-600 hover:shadow-md text-[13px]'
                  >
                    <img className='w-4 h-4' src="/signup/twitter.png"/>
                    Sign up with X
                  </button>
              </div>
          </div>
          

      </div>
    </div>
  )
}

export default SignUp;
