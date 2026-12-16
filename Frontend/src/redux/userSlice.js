import { createSlice } from "@reduxjs/toolkit";

const serverUrl = import.meta.env.VITE_SERVER_URL;
const defaultImg = `${serverUrl}/public/defaultProfile.jpg`

  const formatImage = (img) => {
    if(!img || img === "defaultProfile.jpg") return defaultImg;
    if(img.startsWith("http") || img.startsWith("blob:")) return img;

    return `${serverUrl}/public/${img}`;
  }

export const userSlice = createSlice({
    name: "user",
    initialState: {
        userData: null,
        loading: true,
        otherUsers: null,
        selectedUser: null,
        socket:null,
        onlineUsers: null
    },
    reducers: {
        setUserData: (state, action) => {
            state.userData = {
                ...action.payload,
                image: formatImage(action.payload.image)
            };
            state.loading = false;
        },
        setOtherUsers: (state, action) => {
            state.otherUsers = action.payload.map((user) => ({
                ...user,
                image: formatImage(user.image),
            }));;
            state.loading = false;
        },
        setSelectedUsers: (state, action) => {
            state.selectedUser = action.payload ? {
                ...action.payload,
                image: formatImage(action.payload.image)
            }: null;
            state.loading = false;
        },
        setLoadingFalse: (state) => {
            state.loading = false; // if auth fail then loading ends
        },
        setSocket: (state, action) => {
            state.socket = action.payload
        },
        setOnlineUsers: (state, action) => {
            state.onlineUsers = action.payload
        }
    }
})

export const {setUserData, setOtherUsers,setSelectedUsers, setLoadingFalse, setSocket, setOnlineUsers } = userSlice.actions
export default userSlice.reducer