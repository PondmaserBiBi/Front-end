import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '/img/react-logo.png';
import { FaBars } from "react-icons/fa";
import Themebutton from './Themebutton';
import { AuthContext } from '../context/AuthContext'; 

function Navbar() {
    const [toggle, setToggle] = useState(false);
    const { user, logout } = useContext(AuthContext); 
    const navigate = useNavigate();

    const handleToggle = () => setToggle(!toggle);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className='shadow-lg py-5 md:p-0 relative dark:bg-zinc-800 dark:text-white'>
            <div className='container mx-auto'>
                <div className='flex flex-col md:flex-row md:justify-between md:items-center'>
                    <Link className='flex items-center' to="/">
                        <img src={Logo} alt="React Dev logo" />
                        React Dev
                    </Link>

                    <FaBars
                        onClick={handleToggle}
                        className='absolute right-5 top-10 cursor-pointer md:hidden'
                    />

                    <ul className={`flex flex-col md:flex md:flex-row ${toggle ? 'block' : 'hidden'}`}>
                        <li className='mx-5'><Link to="/">Home</Link></li>
                        <li className='mx-5'><Link to="/about">About</Link></li>
                        <li className='mx-5'><Link to="/services">Services</Link></li>
                        <li className='mx-5'><Link to="/blog">Blog</Link></li>
                        <li className='mx-5'><Link to="/contact">Contact</Link></li>

                        {user ? (
                            <>
                                <li className='mx-5 font-semibold text-sky-600'>Hello {user.username}</li>
                                <li className='mx-5'>
                                    <button
                                        onClick={handleLogout}
                                        className="text-red-500 hover:underline"
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li className='mx-5'><Link to="/login">Login</Link></li>
                        )}

                        <li className='mx-5'><Themebutton /></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
