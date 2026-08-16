import { useEffect, useMemo, useState } from 'react';
import { courses } from '../services/data';
import CourseCard from '../components/CourseCard';

function CoursesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [filteredCourses, setFilteredCourses] = useState(courses);

  const categories = useMemo(() => ['All', ...new Set(courses.map((course) => course.category))], []);

  useEffect(() => {
    const filtered = courses.filter((course) => {
      const matchesSearch = course.title.toLowerCase().includes(query.toLowerCase()) || course.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'All' || course.category === category;
      return matchesSearch && matchesCategory;
    });
    setFilteredCourses(filtered);
  }, [query, category]);

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Explore</p>
          <h2>Browse courses</h2>
        </div>
      </div>

      <div className="toolbar">
        <input
          type="search"
          placeholder="Search courses"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      {filteredCourses.length ? (
        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="empty-state large">No courses match your search. Try a different filter.</div>
      )}
    </div>
  );
}

export default CoursesPage;
