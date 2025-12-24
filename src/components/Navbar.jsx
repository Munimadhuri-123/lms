import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container flex-between">
                <Link to="/" className="nav-logo">
                    <div className="nav-logo-icon">
                        <GraduationCap size={28} />
                    </div>
                    <span className="nav-logo-text">EduPrime</span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu hidden-mobile">
                    {['Home', 'Courses', 'Dashboard', 'About', 'Contact'].map((item) => {
                        const path = item === 'Home' ? '/' : `/${item.toLowerCase()}`;
                        const isActive = location.pathname === path;
                        return (
                            <Link
                                key={item}
                                to={path}
                                className={`nav-link ${isActive ? 'active' : ''}`}
                            >
                                {item}
                            </Link>
                        );
                    })}
                </div>

                <div className="desktop-auth hidden-mobile">
                    <button className="btn btn-primary">Get Started</button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="mobile-toggle hidden-desktop"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Menu */}
                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <div className="mobile-menu-close">
                        <button onClick={() => setIsOpen(false)} className="close-btn">
                            <X size={28} />
                        </button>
                    </div>
                    {['Home', 'Courses', 'Dashboard', 'About', 'Contact'].map((item) => (
                        <Link
                            key={item}
                            to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                            className="mobile-nav-item"
                            onClick={() => setIsOpen(false)}
                        >
                            {item}
                        </Link>
                    ))}
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }} onClick={() => setIsOpen(false)}>Get Started</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
