import React from 'react';
import { courses } from '../data/courses';
import ProgressBar from '../components/ProgressBar';
import { PlayCircle, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    // Simulate user data
    const enrolledCourses = [
        { ...courses[0], progress: 75, status: 'In Progress' },
        { ...courses[2], progress: 30, status: 'In Progress' },
        { ...courses[4], progress: 100, status: 'Completed' }
    ];

    return (
        <div className="section" style={{ background: 'var(--light-gray)', minHeight: '90vh' }}>
            <div className="container">
                <h1 style={{ marginBottom: '40px' }}>Student Dashboard</h1>

                {/* Stats */}
                <div className="grid-4" style={{ marginBottom: '40px' }}>
                    <div className="card flex-center flex-col" style={{ padding: '32px' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)' }}>3</span>
                        <span>Enrolled Courses</span>
                    </div>
                    <div className="card flex-center flex-col" style={{ padding: '32px' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--warning)' }}>2</span>
                        <span>In Progress</span>
                    </div>
                    <div className="card flex-center flex-col" style={{ padding: '32px' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--success)' }}>1</span>
                        <span>Completed</span>
                    </div>
                    <div className="card flex-center flex-col" style={{ padding: '32px' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--accent)' }}>5</span>
                        <span>Certificates</span>
                    </div>
                </div>

                <h2 style={{ marginBottom: '24px' }}>My Learning</h2>

                <div className="flex-col gap-4">
                    {enrolledCourses.map(course => (
                        <div key={course.id} className="card card-horizontal">
                            <img src={course.image} alt={course.title} style={{ width: '200px', height: '120px', borderRadius: '8px', objectFit: 'cover' }} />

                            <div style={{ flex: 1 }}>
                                <div className="flex-between" style={{ marginBottom: '12px' }}>
                                    <h3 style={{ fontSize: '1.25rem' }}>{course.title}</h3>
                                    {course.status === 'Completed' ? (
                                        <span className="badge" style={{ background: 'var(--success)', color: 'white' }}>Completed</span>
                                    ) : (
                                        <span className="badge" style={{ background: 'var(--warning)', color: 'white' }}>In Progress</span>
                                    )}
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <div className="flex-between" style={{ marginBottom: '8px', fontSize: '0.875rem' }}>
                                        <span>{course.progress}% Complete</span>
                                        <span>{course.duration} Total</span>
                                    </div>
                                    <ProgressBar progress={course.progress} color={course.progress === 100 ? 'var(--success)' : 'var(--primary)'} />
                                </div>

                                <div className="flex gap-2">
                                    <button className="btn btn-primary" style={{ padding: '8px 24px' }}>
                                        {course.progress === 100 ? 'Review Course' : 'Continue Learning'}
                                    </button>
                                    {course.progress === 100 && (
                                        <button className="btn btn-secondary flex-center gap-2" style={{ padding: '8px 24px' }}>
                                            <Award size={18} /> Download Certificate
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Responsive Dashboard fix */}

            </div>
        </div>
    );
};

export default Dashboard;
