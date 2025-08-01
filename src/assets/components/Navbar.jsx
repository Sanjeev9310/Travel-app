import React from 'react'
import "./navbar.css"
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div className='nav-section'>
      <div className="main-title">Trip.io</div>
      <div className='nav-heading'>
      <nav>
        <ul>
            <li className="nav-link"><Link to="/">Home</Link></li>
            <li className="nav-link"><Link to="/">Services</Link></li>
            <li className="nav-link"><Link to="/">Hotels</Link></li>
            <li className="nav-link"><Link to="/">Package</Link></li>
            <li className="login-btn"><Link to="/login">Login</Link></li>
        </ul>
      </nav>
      </div>
    </div>
  )
}

export default Navbar
