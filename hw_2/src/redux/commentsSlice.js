import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"

export const fetchComments = createAsyncThunk("comments/fetchComments", async () => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/comments")
        return response.data
    } catch(error) {
        console.error("Fetch error:", error);
    }
    
})






const commentsSlice = createSlice({
    name: "commentsSlice",
    initialState: {
        comments: [],
        status: 'idle',
        error: null
    },
    reducers: [],
    extraReducers: (builder) => {
    builder
        .addCase(fetchComments.pending, (state) => {
            state.status = "loading";
            state.error = null;
        })
        .addCase(fetchComments.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.comments = action.payload;
        })
        .addCase(fetchComments.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message;
        });
    },
});

// Export reducer
export default commentsSlice.reducer;
