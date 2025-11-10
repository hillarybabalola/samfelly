import React, { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Hansteps from './components/pages/Hansteps'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home />
      case 'about':
        return <About />
      case 'hansteps':
        return <Hansteps />
      default:
        return <Home />
    }
  }

  return (
    <div className="app">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <main className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="notebook-container">
          <div className="notebook-paper">
            {renderPage()}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
