import React, { useEffect } from 'react'
import { useCommentsStore } from '../store/commentsStore'

export const CommentsList = () => {
    const { comments, status, error, fetchComments } = useCommentsStore()

    useEffect(() => {
        if (status === 'idle') fetchComments()
    }, [status, fetchComments])

    if (status === 'loading') return <div>Loading...</div>
    if (status === 'failed') return <div>Error: {error}</div>

    return (
        <div>
            {comments.map(c => (
                <p key={c.id}>{c.name}</p>
            ))}
        </div>
    )
}
