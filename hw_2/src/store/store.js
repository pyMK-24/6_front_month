import { configureStore } from "@reduxjs/toolkit"
import commentsReducer from "../redux/commentsSlice"
import usersReducer from "../redux/usersSlice"

export const store = configureStore({
    reducer: {
        commentsReducer,
        usersReducer
    }
})