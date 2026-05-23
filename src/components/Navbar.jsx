import {Link,NavLink} from "react-router-dom"
import React from 'react'

export default function Navbar() {
  return (
   <nav
    className="nav justify-content-center  "
   >
    <NavLink className="nav-link" to='/' aria-current="page">FakeStore</NavLink>
    
    <NavLink className="nav-link" to='/about'>About</NavLink>
    <NavLink className="nav-link" to='/contact'>Contact</NavLink>
   </nav>
   
  )
}
