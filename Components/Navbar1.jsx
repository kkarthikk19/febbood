import React from 'react'
import './Navbar1.css';
import { Link } from 'react-router-dom';

const Navbar1 = () => {
  return (
         <div className="navbar-wrapper">
      <div className="navbar">
        
        {/* Left Logo */}
       <div className="navbar-logo">

</div>


        {/* Right Buttons */}
        <div className="navbar-buttons">
          <Link to='/login'>
          <button className="nav-btn">Login</button>
          </Link>
           <Link to='/about'>
          <button className="nav-btn">About Us</button>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Navbar1