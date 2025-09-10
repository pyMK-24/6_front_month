import React, { useEffect } from 'react'
import { useUsersStore } from '../store/usersStore'

export const UsersList = () => {
    const { users, status, error, fetchUsers } = useUsersStore()

    useEffect(() => {
            if (status === 'idle') fetchUsers()
        }, [status, fetchUsers])
    
    if (status === 'loading') return <div>Loading...</div>
    if (status === 'failed') return <div>Error: {error}</div>
    
    return (
        <div>
            {users.map(u => (
                <p key={u.id}>{u.name}</p>
            ))}
        </div>
    )
}