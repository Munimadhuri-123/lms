import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, BookOpen, Star, ArrowRight } from 'lucide-react';

const CourseCard = ({ course }) => {
    return (
        <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                    src={course.image}
                    alt={course.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div className={`badge ${course.category.toLowerCase()}`} style={{ position: 'absolute', top: '16px', left: '16px' }}>
                    {course.category}
                </div>
            </div>

            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div className="flex-between" style={{ marginBottom: '12px' }}>
                    <div className="flex-center gap-1" style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>
                        <Clock size={16} />
                        <span>{course.duration}</span>
                    </div>
                    <div className="flex-center gap-1" style={{ fontSize: '0.9rem', color: '#fbbf24', fontWeight: 'bold' }}>
                        <Star size={16} fill="#fbbf24" />
                        <span>{course.rating}</span>
                        <span style={{ color: 'var(--gray)', fontWeight: 'normal' }}>({course.reviews})</span>
                    </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', flex: 1 }}>{course.title}</h3>

                <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--light-gray)' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>${course.price}</span>
                    <Link to={`/courses/${course.id}`} className="btn" style={{ padding: '8px 16px', color: 'var(--primary)', fontWeight: '600' }}>
                        Details <ArrowRight size={18} style={{ marginLeft: '4px' }} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
