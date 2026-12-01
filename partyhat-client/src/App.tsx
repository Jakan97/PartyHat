import { useState } from 'react'
import HomePage from './home/HomePage'
import Lobby from './game/Lobby'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {

  return (
    <Router>
      <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/game" element={<Lobby />} />
      </Routes>
    </Router>
      
  )
}

export default App
