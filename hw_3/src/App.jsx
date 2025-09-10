import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { CommentsList } from './components/CommmentsList'
import { UsersList } from './components/UsersList'

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route>
          <Route path='/comments' element={<CommentsList />} />
          <Route path='/users' element={<UsersList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App