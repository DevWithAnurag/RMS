import React from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const userName = localStorage.getItem("username"); // Check if user is logged in

    const handleLogout = () => {
        const confirmLogout = window.confirm("Are you sure you want to log out?");
        if (confirmLogout) {
            localStorage.removeItem("username");
            window.location.reload();
        }
    };

    return (
        <>
            <div className="nav-center">
                {userName && (
                    <Link to={'/user/dashboard'} style={{
                        top: 2,
                        left: 0,
                        position: 'absolute',
                        width: '85px',
                    }}>
                        <img
                            src="src/assets/user.png"
                            alt=""
                            style={{
                                width: '85px',
                            }}
                        />
                    </Link>
                )}

                <nav>
                    <div className="nav-item home"><Link to="/">Home</Link></div>
                    <div className="nav-item contact-us">Contact Us</div>
                    <div className="nav-item Blog"><>Blog</></div>
                    <div className="nav-item about-us"><>About-Us</></div>

                    <div className="nav-item nav-btn">
                        {userName ? (
                            <button className="logout-btn" onClick={handleLogout}>Logout</button>
                        ) : (
                            <a href="/login"><button className="login-btn">Login</button></a>
                        )}
                    </div>
                </nav>

                <div className="cart-img">
                    <a href="/user/cart">
                        <img src="src/assets/cart.png" alt="cart" width={50} />
                    </a>
                </div>
            </div>
        </>
    );
};

export default Navbar;
