import { useState } from 'react'
import './Header.css'

const Header = ({ isMenuOpen, toggleMenu }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <ul className="nav-list">
              <li><a href="#home">Shop</a></li>
              <li><a href="#collections">About</a></li>
              <li><a href="#products">Theme Features</a></li>
              {/* <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li> */}
            </ul>
          </nav>

          <div className="logo">
            <a href="/">FLOW</a>
          </div>

          <div className="header-actions">
            <a href="#search" className="search-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </a>
            <a href="#cart" className="cart-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="m1 1 4 4 13 13 4-4-13-13z"></path>
              </svg>
            </a>
            <button className="hamburger" onClick={toggleMenu}>
              <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
              <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
              <span className={`hamburger-line ${isMenuOpen ? 'active' : ''}`}></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
