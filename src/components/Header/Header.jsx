import React, { useEffect, useState } from 'react'
import Logo from './../../assets/logo.jpg'
import './Header.css'
import { NavLink } from 'react-router-dom';

function Header() {
  const [theme, setTheme] = useState(JSON.parse(localStorage.getItem("theme")) || "medium");

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
    document.documentElement.classList = "";
    document.documentElement.classList.add(theme);
  },[theme])

  return (
    <header>
        <div className='left'>
            <div className="logo-img">
              <a href='/' className='logo-link'>
                <img src={Logo} alt="logo" className="logoimg" />
                <span className="title">Taskmate app</span>
              </a>
            </div>
            <div className="menu-navigation">
              <nav className='navigation'>
                <NavLink to ="/" className="link">Home</NavLink>
                <NavLink to ="/tasks" className="link">Tasks</NavLink>
                <NavLink to ="/about" className="link">About</NavLink>
              </nav>
            </div>
            <div className="themeSelector">
              <span onClick={() => setTheme("light")} className={theme === "light"? "light active": "light"}></span>
              <span onClick={() => setTheme("medium")} className={theme === "medium"? "medium active": "medium"}></span>
              <span onClick={() => setTheme("dark")} className={theme === "dark"? "dark active": "dark"}></span>
              <span onClick={() => setTheme("g1")} className={theme === "g1"? "g1 active": "g1"}></span>
              <span onClick={() => setTheme("g2")} className={theme === "g2"? "g2 active": "g2"}></span>
              <span onClick={() => setTheme("g3")} className={theme === "g3"? "g3 active": "g3"}></span>
            </div>
        </div>
    </header>
  )
}

export default Header
