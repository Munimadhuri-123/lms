import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courses } from '../data/courses';
import { Clock, BarChart, Users, CheckCircle, ChevronDown, ChevronUp, PlayCircle, Star } from 'lucide-react';
import ProgressBar from '../components/ProgressBar';

const CourseDetails = () => {
    const { id } = useParams();
    const course = courses.find(c => c.id === parseInt(id));
    const [activeAccordion, setActiveAccordion] = useState(0);

    if (!course) {
        return (
            <div className="container section flex-center flex-col" style={{ minHeight: '60vh' }}>
                <h2>Course not found</h2>
                <Link to="/courses" className="btn btn-primary" style={{ marginTop: '20px' }}>Back to Courses</Link>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div style={{ background: 'var(--dark)', color: 'var(--white)', padding: '80px 0' }}>
                <div className="container">
                    <div className="grid-2-1">
                        <div>
                            <div className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'var(--white)', marginBottom: '16px', display: 'inline-block' }}>
                                {course.category}
                            </div>
                            <h1 style={{ color: 'var(--white)', marginBottom: '16px' }}>{course.title}</h1>
                            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)', marginBottom: '24px' }}>
                                {course.description}
                            </p>

                            <div className="flex gap-4" style={{ marginBottom: '32px', flexWrap: 'wrap' }}>
                                <div className="flex-center gap-2">
                                    <img src="https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random" style={{ width: '32px', height: '32px', borderRadius: '50%' }} alt="" />
                                    <span>Created by <span style={{ color: 'var(--primary-light)' }}>{course.instructor}</span></span>
                                </div>
                                <div className="flex-center gap-1">
                                    <Star size={18} fill="#fbbf24" color="#fbbf24" />
                                    <span>{course.rating} ({course.reviews} ratings)</span>
                                </div>
                            </div>

                            <div className="flex gap-4" style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>
                                <div className="flex-center gap-2"><Clock size={16} /> {course.duration}</div>
                                <div className="flex-center gap-2"><BarChart size={16} /> {course.level}</div>
                                <div className="flex-center gap-2"><Users size={16} /> Enrolled: 1,234</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container section">
                <div className="grid-2-1" style={{ alignItems: 'start' }}>

                    {/* Main Content */}
                    <div>
                        <div className="card" style={{ marginBottom: '40px' }}>
                            <h3 style={{ marginBottom: '24px' }}>What you'll learn</h3>
                            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                {[
                                    "Master the core concepts and advanced techniques",
                                    "Build real-world projects for your portfolio",
                                    "Understand best practices and industry standards",
                                    "Get ready for technical interviews",
                                    "Debug and troubleshoot complex issues",
                                    "Collaborate effectively in a team environment"
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-2" style={{ alignItems: 'flex-start' }}>
                                        <CheckCircle size={20} color="var(--success)" style={{ flexShrink: 0, marginTop: '4px' }} />
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <h3 style={{ marginBottom: '24px' }}>Course Syllabus</h3>
                        <div style={{ border: '1px solid #e2e8f0', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            {course.syllabus.map((module, index) => (
                                <div key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                    <button
                                        onClick={() => setActiveAccordion(activeAccordion === index ? -1 : index)}
                                        className="flex-between"
                                        style={{
                                            width: '100%',
                                            padding: '24px',
                                            background: activeAccordion === index ? 'var(--light-gray)' : 'var(--white)',
                                            textAlign: 'left'
                                        }}
                                    >
                                        <div className="flex-center gap-2">
                                            <span style={{ fontWeight: '600', color: 'var(--gray)' }}>Module {index + 1}</span>
                                            <span style={{ fontWeight: '600' }}>{module.title}</span>
                                        </div>
                                        {activeAccordion === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </button>
                                    {activeAccordion === index && (
                                        <div style={{ padding: '24px', background: 'var(--white)', borderTop: '1px solid #e2e8f0' }}>
                                            <p style={{ marginBottom: '16px' }}>{module.content}</p>
                                            {/* Fake Lessons */}
                                            <div className="flex-col gap-2">
                                                {['Introduction', 'Core Concepts', 'Practical Exercise', 'Quiz'].map((lesson, lInfo) => (
                                                    <div key={lInfo} className="flex-between" style={{ padding: '12px', background: 'var(--light-gray)', borderRadius: '8px' }}>
                                                        <div className="flex-center gap-2">
                                                            <PlayCircle size={16} color="var(--primary)" />
                                                            <span style={{ fontSize: '0.9rem' }}>{lesson}</span>
                                                        </div>
                                                        <span style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>10:00</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div style={{ position: 'sticky', top: '100px' }}>
                        <div className="card" style={{ boxShadow: 'var(--shadow-custom)' }}>
                            <img src={course.image} alt={course.title} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: '24px' }} />

                            <div className="flex-between" style={{ marginBottom: '24px' }}>
                                <span style={{ fontSize: '2rem', fontWeight: '700' }}>${course.price}</span>
                                <span style={{ textDecoration: 'line-through', color: 'var(--gray)' }}>${(course.price * 1.5).toFixed(2)}</span>
                            </div>

                            <button className="btn btn-primary" style={{ width: '100%', marginBottom: '16px' }}>
                                Enroll Now
                            </button>
                            <button className="btn btn-secondary" style={{ width: '100%' }}>
                                Add to Wishlist
                            </button>

                            <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--light-gray)' }}>
                                <p style={{ fontWeight: '600', marginBottom: '12px' }}>This course includes:</p>
                                <ul className="flex-col gap-2" style={{ fontSize: '0.9rem', color: 'var(--dark-light)' }}>
                                    <li className="flex-center gap-2"><PlayCircle size={16} /> 24 hours on-demand video</li>
                                    <li className="flex-center gap-2"><BookOpen size={16} /> 15 articles</li>
                                    <li className="flex-center gap-2"><Zap size={16} /> 10 coding exercises</li>
                                    <li className="flex-center gap-2"><Award size={16} /> Certificate of completion</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Responsive Sidebar fix */}


                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
