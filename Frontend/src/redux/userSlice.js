import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name: "user",
    initialState: {
        userData: null,
        loading: true,
    },
    reducers: {
        setUserData: (state, action) => {
            state.userData = action.payload;
            state.loading = false;
        },
        setLoadingFalse: (state) => {
            state.loading = false; // if auth fail then loading ends
        }
    }
})

export const {setUserData, setLoadingFalse} = userSlice.actions
export default userSlice.reducer