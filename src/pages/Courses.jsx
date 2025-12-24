import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/courses';

const Courses = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(courses.map(course => course.category))];

    const filteredCourses = useMemo(() => {
        return courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    return (
        <div className="section" style={{ background: 'var(--light-gray)', minHeight: '80vh' }}>
            <div className="container">
                <h1 style={{ marginBottom: '40px', textAlign: 'center' }}>Explore Our Courses</h1>

                {/* Filters and Search */}
                <div className="card" style={{ marginBottom: '40px', padding: '20px' }}>
                    <div className="flex-between" style={{ flexWrap: 'wrap', gap: '20px' }}>

                        {/* Categories */}
                        <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: '4px' }}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                                    style={{ padding: '8px 20px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div style={{ position: 'relative', width: '300px', maxWidth: '100%' }}>
                            <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray)' }} />
                            <input
                                type="text"
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="input"
                                style={{ paddingLeft: '40px' }}
                            />
                        </div>
                    </div>
                </div>

                {/* Results */}
                {filteredCourses.length > 0 ? (
                    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                        {filteredCourses.map(course => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--gray)' }}>
                        <Search size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                        <h3>No courses found</h3>
                        <p>Try adjusting your search or filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Courses;
