import React, { use, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchComments } from '../redux/commentsSlice'

export const CommentsList = () => {
    const dispatch = useDispatch()
    
    const { comments, status, error } = useSelector(state => state.commentsReducer)
    
    useEffect(() => {
        if (status == 'idle') dispatch(fetchComments())
    }, [status, dispatch])

    if (status === 'loading') return <div>Loading...</div>;
    if (status === 'error') return <div>Error: {error}</div>;

    return (
        <div>
            {comments.map(c => (
                <p key={c.id}>{c.name}</p>
            ))}
        </div>
    )
}
