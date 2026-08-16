import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../services/data';

function CourseDetailPage() {
  const { id } = useParams();
  const { currentUser, enrollCourse, getCourseProgress } = useAuth();
  const course = courses.find((item) => item.id === id);
  const progress = course ? getCourseProgress(course.id) : { percent: 0, completedLessons: 0, totalLessons: 0 };

  if (!course) {
    return <div className="empty-state large">Course not found.</div>;
  }

  const enrolled = currentUser?.enrollments.includes(course.id);

  return (
    <div className="page-section">
      <div className="course-detail">
        <img src={course.image} alt={course.title} className="detail-image" />
        <div className="detail-content">
          <p className="eyebrow">{course.category}</p>
          <h2>{course.title}</h2>
          <p className="course-detail__meta">
            by {course.instructor} · {course.duration} · {course.difficulty}
          </p>
          <p>{course.description}</p>

          <div className="detail-actions">
            {!enrolled ? (
              <button type="button" className="btn btn-primary" onClick={() => enrollCourse(course.id)}>
                Enroll now
              </button>
            ) : (
              <Link to={`/lesson/${course.id}/${course.lessons[0].id}`} className="btn btn-primary">
                Continue learning
              </Link>
            )}
            <span className="detail-progress">{progress.percent}% complete</span>
          </div>

          <div className="detail-grid">
            <div className="panel-card">
              <h3>Curriculum</h3>
              <ul className="check-list">
                {course.curriculum.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="panel-card">
              <h3>Lessons</h3>
              <ul className="lesson-list">
                {course.lessons.map((lesson, index) => (
                  <li key={lesson.id}>
                    <span>{index + 1}. {lesson.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetailPage;
