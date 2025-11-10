import React, { useState } from 'react'
import './Sidebar.css'

const Sidebar = ({ currentPage, setCurrentPage, sidebarOpen, setSidebarOpen }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const handleNavigation = (page) => {
    setCurrentPage(page)
    if (window.innerWidth <= 768) {
      setSidebarOpen(false)
    }
  }

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen)
  }

  return (
    <>
      <button
        className={`menu-toggle ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h1 className="logo">Samfelly</h1>
          <p className="tagline">Homework Help</p>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavigation('home')}
          >
            <span className="nav-icon">🏠</span>
            Home
          </button>

          <div className="dropdown-container">
            <button
              className={`nav-item dropdown-trigger ${dropdownOpen ? 'open' : ''}`}
              onClick={toggleDropdown}
            >
              <span className="nav-icon">📚</span>
              Programs
              <span className={`dropdown-arrow ${dropdownOpen ? 'rotate' : ''}`}>▼</span>
            </button>

            <div className={`dropdown-menu ${dropdownOpen ? 'open' : ''}`}>
              <button
                className={`dropdown-item ${currentPage === 'about' ? 'active' : ''}`}
                onClick={() => handleNavigation('about')}
              >
                About Us
              </button>
              <button
                className={`dropdown-item ${currentPage === 'hansteps' ? 'active' : ''}`}
                onClick={() => handleNavigation('hansteps')}
              >
                Hansteps x Samfelly
              </button>
            </div>
          </div>

          <button className="nav-item contact-btn">
            <span className="nav-icon">✉️</span>
            Contact
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>Making homework fun! 📝</p>
        </div>
      </div>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </>
  )
}

export default Sidebar
