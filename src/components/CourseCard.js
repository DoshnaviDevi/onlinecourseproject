import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function CourseCard({ course }) {
  const { currentUser, enrollCourse, getCourseProgress } = useAuth();
  const enrolled = currentUser?.enrollments.includes(course.id);
  const progress = getCourseProgress(course.id);

  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} className="course-card__image" />
      <div className="course-card__body">
        <div className="course-card__meta">
          <span>{course.category}</span>
          <span>{course.difficulty}</span>
        </div>
        <h3>{course.title}</h3>
        <p className="course-card__instructor">by {course.instructor}</p>
        <p className="course-card__description">{course.description}</p>
        <div className="course-card__stats">
          <span>⏱ {course.duration}</span>
          <span>{course.lessons.length} lessons</span>
        </div>
        {enrolled && (
          <div className="course-card__progress">
            <div className="progress-bar">
              <span style={{ width: `${progress.percent}%` }} />
            </div>
            <small>{progress.percent}% complete</small>
          </div>
        )}
        <div className="course-card__actions">
          <Link to={`/courses/${course.id}`} className="btn btn-secondary">
            View Details
          </Link>
          {!enrolled ? (
            <button type="button" className="btn btn-primary" onClick={() => enrollCourse(course.id)}>
              Enroll
            </button>
          ) : (
            <Link to={`/lesson/${course.id}/${course.lessons[0].id}`} className="btn btn-primary">
              Continue
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
