import { create } from 'zustand'
import axios from 'axios'

export const useCommentsStore = create((set) => ({
    comments: [],
    status: 'idle',
    error: null,

    fetchComments: async () => {
        set({ status: 'loading', error: null })
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/comments')
            set({ comments: response.data, status: 'succeeded' })
        } catch (error) {
            console.error(error)
            set({ status: 'failed', error: error.message })
        }
    }
}))
