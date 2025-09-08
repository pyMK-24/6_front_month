import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users")
        return response.data
    }catch (error) {
        console.error("Fetch error:", error);
    }
});



const usersSlice = createSlice({
    name: "users",
    initialState: {
        users: [],
        status: 'idle',
        error: null
    },
    reducers: {},
    extraReducers: builder => {
    builder
        .addCase(fetchUsers.pending, (state) => {
            state.status = 'loading';
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
            state.status = 'success';
            state.users = action.payload;
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            state.status = 'error';
            state.error = action.error.message;
        });
    }
})

export default usersSlice.reducer