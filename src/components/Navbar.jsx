// import React from 'react'
import logoFull from '../assets/WhiteLight Logo.png';

function NavBar() {
    return (
        <nav className="flex items-center justify-center px-6 py-4 bg-transparent border-b border-white/10">
            <img src={logoFull} alt="White Light Realty" className="h-20 w-60" />
            {/* <a
                href="#brief"
                className="px-5 py-2 text-sm tracking-widest uppercase border border-white hover:bg-white hover:text-black transition"
            >
                Start a Brief
            </a> */}
        </nav>
    )  
}

export default NavBar
