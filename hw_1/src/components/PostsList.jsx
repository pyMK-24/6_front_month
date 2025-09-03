import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPosts } from './postsSlice'


export const PostsList = () => {
    const dispatch = useDispatch()

    const { posts, status, error } = useSelector(state => state.postsReducer)

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPosts())
        }
    }, [status, dispatch])

    return (
    <>
        {posts.map(post => (
        <div key={post.id}>
            <p>{post.title}</p>
            <p>{post.body}</p>
        </div>
        ))}
    </>
    )
}
