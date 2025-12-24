import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={{ background: 'var(--dark)', color: 'var(--white)', paddingTop: '80px', paddingBottom: '30px' }}>
            <div className="container">
                <div className="grid grid-footer" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '60px' }}>

                    {/* Brand */}
                    <div className="footer-col">
                        <div className="flex-center gap-2" style={{ justifyContent: 'flex-start', marginBottom: '20px' }}>
                            <h2 style={{ color: 'var(--white)', fontSize: '2rem' }}>EduPrime</h2>
                        </div>
                        <p style={{ color: 'var(--gray)', marginBottom: '24px' }}>
                            Empowering learners worldwide with cutting-edge skills for the future. Join our community today.
                        </p>
                        <div className="social-links flex gap-2">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                                <a key={index} href="#" style={{
                                    background: 'rgba(255,255,255,0.1)',
                                    padding: '10px',
                                    borderRadius: '50%',
                                    color: 'var(--white)',
                                    transition: 'background 0.3s'
                                }}
                                    onMouseOver={(e) => e.currentTarget.style.background = 'var(--primary)'}
                                    onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4 style={{ color: 'var(--white)', marginBottom: '24px', fontSize: '1.25rem' }}>Quick Links</h4>
                        <ul className="flex-col gap-2">
                            {['Home', 'Courses', 'Methodology', 'Instructors', 'Pricing'].map(item => (
                                <li key={item}>
                                    <Link to="/" style={{ color: 'var(--gray)', transition: 'color 0.2s' }}
                                        onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
                                        onMouseOut={(e) => e.target.style.color = 'var(--gray)'}
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h4 style={{ color: 'var(--white)', marginBottom: '24px', fontSize: '1.25rem' }}>Contact Us</h4>
                        <ul className="flex-col gap-2">
                            <li className="flex gap-2" style={{ color: 'var(--gray)' }}>
                                <MapPin size={20} className="text-primary" style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>123 Innovation Drive, Tech Valley, CA 94043</span>
                            </li>
                            <li className="flex gap-2" style={{ color: 'var(--gray)' }}>
                                <Mail size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>support@eduprime.com</span>
                            </li>
                            <li className="flex gap-2" style={{ color: 'var(--gray)' }}>
                                <Phone size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-col">
                        <h4 style={{ color: 'var(--white)', marginBottom: '24px', fontSize: '1.25rem' }}>Newsletter</h4>
                        <p style={{ color: 'var(--gray)', marginBottom: '16px' }}>Subscribe to get latest updates and offers.</p>
                        <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', gap: '8px' }}>
                            <input type="email" placeholder="Email address" style={{
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '12px',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--white)',
                                width: '100%'
                            }} />
                            <button className="btn btn-primary" style={{ padding: '12px' }}>
                                Send
                            </button>
                        </form>
                    </div>

                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px', textAlign: 'center', color: 'var(--gray)' }}>
                    <p>&copy; {new Date().getFullYear()} EduPrime LMS. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
