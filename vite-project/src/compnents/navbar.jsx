import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='flex flex-row gap-4 place-content-evenly p-4 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl shadow-lg'>
      <NavLink to="/" className={({ isActive }) =>
        `font-bold text-lg transition-all duration-300 ${isActive ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`
      }>
        Home
      </NavLink>
      <NavLink to="/pastes" className={({ isActive }) =>
        `font-bold text-lg transition-all duration-300 ${isActive ? 'text-blue-400' : 'text-gray-300 hover:text-white'}`
      }>
        Pastes
      </NavLink>
    </nav>
  )
}

export default Navbar
