import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            setStatus('error');
            return;
        }
        // Simulate API call
        setStatus('sending');
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        }, 1500);
    };

    return (
        <div className="section container">
            <div className="grid-2-1" style={{ gap: '60px' }}>

                {/* Contact Info */}
                <div>
                    <h1 style={{ marginBottom: '24px' }}>Get in Touch</h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: 'var(--gray)' }}>
                        Have questions about our courses? Want to partner with us? Fill out the form and we will get back to you within 24 hours.
                    </p>

                    <div className="flex-col gap-4">
                        <div className="flex gap-4">
                            <div style={{ background: 'var(--primary-light)', padding: '16px', borderRadius: '12px', color: 'white' }}>
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '4px' }}>Phone</h4>
                                <p>+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div style={{ background: 'var(--secondary)', padding: '16px', borderRadius: '12px', color: 'white' }}>
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '4px' }}>Email</h4>
                                <p>support@eduprime.com</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div style={{ background: 'var(--accent)', padding: '16px', borderRadius: '12px', color: 'white' }}>
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '4px' }}>Office</h4>
                                <p>123 Innovation Dr, Tech Valley, CA 94043</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="card" style={{ padding: '40px' }}>
                    <h3 style={{ marginBottom: '24px' }}>Send us a Message</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label className="label">Full Name</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="label">Email Address</label>
                            <input
                                type="email"
                                className="input"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="label">Message</label>
                            <textarea
                                className="textarea"
                                rows="5"
                                placeholder="How can we help you?"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            ></textarea>
                        </div>

                        {status === 'error' && <p style={{ color: 'var(--error)', marginBottom: '16px' }}>Please fill in all fields.</p>}
                        {status === 'success' && <p style={{ color: 'var(--success)', marginBottom: '16px' }}>Message sent successfully!</p>}

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : 'Send Message'} <Send size={18} style={{ marginLeft: '8px' }} />
                        </button>
                    </form>
                </div>
            </div>

            {/* Responsive Fix */}

        </div>
    );
};

export default Contact;
