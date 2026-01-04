import React, { PureComponent } from 'react'
import { Routes, Route } from 'react-router-dom'

import JoinRoom from './components/JoinRoom'
import ChatRoom from './components/ChatRoom'
import Counter from './components/Counter' // remove if you don't have this
import { ToastContainer } from 'react-toastify'

export class App extends PureComponent {
  render() {
    return (
      <>
      <Routes>
        <Route path="/" element={<JoinRoom />} />
        <Route path="/chat/:roomId" element={<ChatRoom />} />
        <Route path="/counter" element={<Counter />} />
      </Routes>
      <ToastContainer position="top-center" autoClose={2000} />
      </>
    )
  }
}

export default App
