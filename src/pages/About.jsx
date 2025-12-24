import React from 'react';
import { Target, Eye, Globe } from 'lucide-react';

const About = () => {
    return (
        <div>
            {/* Header */}
            <div style={{ background: 'var(--dark)', color: 'var(--white)', padding: '100px 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ color: 'var(--white)', marginBottom: '24px' }}>About EduPrime</h1>
                    <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto' }}>
                        We are on a mission to democratize education and make high-quality learning accessible to everyone, everywhere.
                    </p>
                </div>
            </div>

            <div className="section container">
                <div className="grid-2-1" style={{ alignItems: 'center', gap: '60px' }}>
                    <div>
                        <h2 style={{ marginBottom: '24px' }}>Our Mission</h2>
                        <p style={{ marginBottom: '24px', fontSize: '1.1rem' }}>
                            Founded in 2023, EduPrime was built with the belief that education should be flexible, affordable, and relevant to the modern world. We partner with industry leaders to create courses that actually help you get hired.
                        </p>
                        <p style={{ fontSize: '1.1rem' }}>
                            Whether you are looking to switch careers, upgrade your skills, or just learn something new, we have the tools you need to succeed.
                        </p>
                    </div>
                    <img
                        src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="About Us"
                        style={{ borderRadius: '24px', boxShadow: 'var(--shadow-lg)' }}
                    />
                </div>
            </div>

            <div className="section" style={{ background: 'var(--light-gray)' }}>
                <div className="container">
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
                        {[
                            { icon: Target, title: 'Our Goal', text: 'To reach 1 million learners by 2025 and help them achieve their career goals.' },
                            { icon: Eye, title: 'Our Vision', text: 'A world where verified skills matter more than traditional degrees.' },
                            { icon: Globe, title: 'Our Values', text: 'Quality, Accessibility, Community, and Continuous Innovation.' }
                        ].map((item, i) => (
                            <div key={i} className="card" style={{ textAlign: 'center', padding: '40px' }}>
                                <div style={{ background: 'var(--primary)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', margin: '0 auto 24px' }}>
                                    <item.icon size={32} />
                                </div>
                                <h3 style={{ marginBottom: '16px' }}>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
