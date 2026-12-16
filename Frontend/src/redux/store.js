import {configureStore} from '@reduxjs/toolkit'
import userReducer from './userSlice.js'
import  messageReducer  from './messageSlice.js'

export const store = configureStore({
    reducer: {
        user: userReducer,
        message: messageReducer,
    },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore the action that sets the socket
        ignoredActions: ["user/setSocket"],
        // Ignore the socket path in your Redux state
        ignoredPaths: ["user.socket"],
      },
    }),
})