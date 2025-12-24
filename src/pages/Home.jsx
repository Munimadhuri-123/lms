import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Award, Zap } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import TestimonialCard from '../components/TestimonialCard';
import { courses } from '../data/courses';
import { testimonials } from '../data/testimonials';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section style={{
                background: 'linear-gradient(135deg, var(--light-gray) 0%, rgba(99, 102, 241, 0.1) 100%)',
                padding: '120px 0 80px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="container">
                    <div className="grid-2-1" style={{ alignItems: 'center', gap: '60px' }}>
                        <div style={{ zIndex: 2 }}>
                            <div className="badge frontend" style={{ display: 'inline-block', marginBottom: '20px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                                🚀  Start your learning journey
                            </div>
                            <h1 style={{ marginBottom: '24px' }}>
                                Unlock Your Potential with <span className="text-gradient">EduPrime</span>
                            </h1>
                            <p style={{ fontSize: '1.25rem', marginBottom: '40px', maxWidth: '500px' }}>
                                Master in-demand skills in Design, Coding, and Business. Join over 10,000 students learning from industry experts.
                            </p>
                            <div className="flex gap-2">
                                <Link to="/courses" className="btn btn-primary">
                                    Explore Courses
                                </Link>
                                <Link to="/about" className="btn btn-secondary">
                                    Learn More
                                </Link>
                            </div>

                            <div className="flex gap-4" style={{ marginTop: '60px' }}>
                                {[
                                    { count: '10k+', label: 'Students' },
                                    { count: '200+', label: 'Courses' },
                                    { count: '50+', label: 'Instructors' }
                                ].map((stat, i) => (
                                    <div key={i}>
                                        <h4 style={{ fontSize: '2rem', color: 'var(--primary)' }}>{stat.count}</h4>
                                        <p style={{ fontSize: '0.9rem' }}>{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                width: '400px',
                                height: '500px',
                                background: 'var(--white)',
                                borderRadius: '24px',
                                boxShadow: 'var(--shadow-xl)',
                                position: 'relative',
                                zIndex: 2,
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'flex-end'
                            }}>
                                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students learning" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            {/* Decorative blobs */}
                            <div style={{ position: 'absolute', top: -40, right: -40, width: '200px', height: '200px', background: 'var(--secondary)', filter: 'blur(80px)', opacity: 0.3, borderRadius: '50%' }}></div>
                            <div style={{ position: 'absolute', bottom: -40, left: -40, width: '200px', height: '200px', background: 'var(--primary)', filter: 'blur(80px)', opacity: 0.3, borderRadius: '50%' }}></div>
                        </div>
                    </div>
                </div>

                {/* Responsive Hero fix */}

            </section>

            {/* Features / Benefits */}
            <section className="section">
                <div className="container">
                    <div className="flex-between" style={{ marginBottom: '60px', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
                        <div style={{ maxWidth: '600px' }}>
                            <h2 style={{ marginBottom: '16px' }}>Why Choose EduPrime?</h2>
                            <p>We provide a comprehensive learning experience that goes beyond just video tutorials.</p>
                        </div>
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
                        {[
                            { icon: BookOpen, title: "Expert Instructors", desc: "Learn from industry professionals who have worked at top tech companies." },
                            { icon: Zap, title: "Interactive Learning", desc: "Practice with hands-on projects, quizzes, and peer-to-peer code reviews." },
                            { icon: Users, title: "Community Support", desc: "Join our active Discord community to get help and network safely." },
                            { icon: Award, title: "Certification", desc: "Earn a verified certificate of completion to showcase on your LinkedIn." }
                        ].map((feature, i) => (
                            <div key={i} className="card" style={{ padding: '32px' }}>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', width: 'fit-content', padding: '12px', borderRadius: '12px', marginBottom: '24px', color: 'var(--primary)' }}>
                                    <feature.icon size={28} />
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{feature.title}</h3>
                                <p>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Courses */}
            <section className="section" style={{ background: 'var(--white)' }}>
                <div className="container">
                    <div className="flex-between" style={{ marginBottom: '60px' }}>
                        <h2>Featured Courses</h2>
                        <Link to="/courses" className="btn btn-secondary">View All Courses</Link>
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
                        {courses.slice(0, 3).map(course => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section">
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: '60px' }}>What Our Students Say</h2>
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
                        {testimonials.map(testimonial => (
                            <TestimonialCard key={testimonial.id} data={testimonial} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section" style={{ background: 'var(--primary)', color: 'var(--white)', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ color: 'var(--white)', marginBottom: '24px' }}>Ready to Start Learning?</h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.25rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
                        Join thousands of students and start your journey towards a new career today.
                    </p>
                    <Link to="/courses" className="btn" style={{ background: 'var(--white)', color: 'var(--primary)' }}>
                        Get Started For Free
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
