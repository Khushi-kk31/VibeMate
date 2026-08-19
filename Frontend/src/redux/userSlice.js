import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name: "user",
    initialState: {
        userData: null,
        loading: true,
        otherUsers: null,
        selectedUser: null,
    },
    reducers: {
        setUserData: (state, action) => {
            state.userData = action.payload;
            state.loading = false;
        },
        setOtherUsers: (state, action) => {
            state.otherUsers = action.payload;
            state.loading = false;
        },
        setSelectedUsers: (state, action) => {
            state.selectedUser = action.payload;
            state.loading = false;
        },
        setLoadingFalse: (state) => {
            state.loading = false; // if auth fail then loading ends
        }
    }
})

export const {setUserData, setOtherUsers,setSelectedUsers, setLoadingFalse} = userSlice.actions
export default userSlice.reducer