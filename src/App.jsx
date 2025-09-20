import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { ClubProvider } from './context/ClubContext'
import AppShell from './components/AppShell'
import Home from './pages/Home'
import News from './pages/News'
import Players from './pages/Players'
import Schedule from './pages/Schedule'
import FanFeed from './pages/FanFeed'
import JoinUs from './pages/JoinUs'
import Sponsors from './pages/Sponsors'

function App() {
  return (
    <ClubProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/players" element={<Players />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/fan-feed" element={<FanFeed />} />
          <Route path="/join-us" element={<JoinUs />} />
          <Route path="/sponsors" element={<Sponsors />} />
        </Routes>
      </AppShell>
    </ClubProvider>
  )
}

export default App