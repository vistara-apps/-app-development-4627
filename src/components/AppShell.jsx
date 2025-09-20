import React from 'react'
import Header from './Header'

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="pt-16">
        {children}
      </main>
    </div>
  )
}

export default AppShell