import React from 'react'
import './Home.css';
import Navbar1 from './Navbar1';

const Home = () => {
  return (
    <div>

         <div className="home-container">
             <Navbar1 />
             <div className="home-logo">
       <img
  src="https://cdn-icons-png.flaticon.com/512/2966/2966481.png"
  alt="Blood Donation Logo"
/>

      </div>
      <div className="home-overlay">
       <h1>Blood Donation Portal</h1>
        <p>Donate Blood, Save Lives ❤️</p>
        <p>Your one step can be someone's hope</p>
      </div>
    </div>
    </div>
  )
}

export default Home