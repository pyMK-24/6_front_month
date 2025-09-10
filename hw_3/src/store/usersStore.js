import { create } from 'zustand'
import axios from 'axios'

export const useUsersStore = create((set) => ({
    users: [],
    status: 'idle',
    error: null,

    fetchUsers: async () => {
        set({ status: 'loading', error: null })
        try {
            const response = await axios.get('https://jsonplaceholder.typicode.com/users')
            set({ users: response.data, status: 'succeeded' })
        } catch(error) {
            console.error(error)
            set({ status: 'failed', error: error.message })
        }
    }
}))