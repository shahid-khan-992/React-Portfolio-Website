import React, { useState } from 'react'
import { FiSun } from "react-icons/fi";
import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
import './Navbar.css';

const Navbar = () => {

    const [isMenuActive, setIsMenuActive] = useState(false);

    const toggleMenu = () => {
        setIsMenuActive(!isMenuActive)
    }

  return (
    <header>
        <nav className='navbar wrapper flex between'>
            <a href="#" className='logo'>
                <span>S</span>Shahid.
            </a>

            <ul className={`desktop-menu flex gap-2 ${isMenuActive ? 'desktop-menu-active' : ''}`}>
                <li>
                    <a href="#" className='link'>Home</a>
                </li>
                <li>
                    <a href="#" className='link'>Services</a>
                </li>
                <li>
                    <a href="#" className='link'>About Me</a>
                </li>
                <li>
                    <a href="#" className='link'>Projects</a>
                </li>
                <li>
                    <a href="#" className='link'>Testimonials</a>
                </li>
                <li>
                    <a href="#" className='link'>Contact Me</a>
                </li>
                <li>
                    <a href="#" className='btn'>Let's Talk</a>
                </li>
            </ul>

            <div className='nav-action flex gap-2'>
                <a href="#" className='icon-container border-inverse'>
                    <FiSun/>
                </a>

                <a href="#" className='btn'>Let's Talk</a>

                <a href="#" className='hamburger' onClick={toggleMenu}>
                    {isMenuActive ? <FaXmark/> : <FaBarsStaggered/>}
                </a>
            </div>
        </nav>
    </header>
  )
}

export default Navbar