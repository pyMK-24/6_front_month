import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { CommentsList } from './components/CommentsList'
import { UserList } from './components/UserList'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route>
          <Route path='/comments' element={<CommentsList />} />
          <Route path='/users' element={<UserList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App