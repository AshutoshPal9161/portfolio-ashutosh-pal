
import React from 'react'
import LeftNavbar from './Nav/LeftNavbar'
import RightNavbar from './Nav/RightNavbar'
import './Header1.css'

const Header1 = () => {
  return (
    <div className="header-container">
      <LeftNavbar />
      <RightNavbar />
    </div>
  )
}

export default Header1