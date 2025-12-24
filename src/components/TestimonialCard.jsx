import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialCard = ({ data }) => {
    return (
        <div className="card" style={{ padding: '32px', position: 'relative' }}>
            <Quote size={40} style={{ position: 'absolute', top: '24px', right: '24px', color: 'var(--primary-light)', opacity: 0.2 }} />

            <div className="flex gap-2" style={{ marginBottom: '16px' }}>
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < data.rating ? "#fbbf24" : "none"} color={i < data.rating ? "#fbbf24" : "#cbd5e1"} />
                ))}
            </div>

            <p style={{ fontSize: '1.1rem', marginBottom: '24px', color: 'var(--dark-light)', fontStyle: 'italic' }}>
                "{data.content}"
            </p>

            <div className="flex-center gap-2" style={{ justifyContent: 'flex-start' }}>
                <img src={data.image} alt={data.name} style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                    <h4 style={{ fontSize: '1rem', marginBottom: '2px' }}>{data.name}</h4>
                    <p style={{ fontSize: '0.875rem' }}>{data.role}</p>
                </div>
            </div>
        </div>
    );
};

export default TestimonialCard;
