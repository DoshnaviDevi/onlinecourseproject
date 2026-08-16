import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../services/data';

function MyCoursesPage() {
  const { currentUser, getCourseProgress } = useAuth();
  const enrollments = currentUser?.enrollments || [];
  const enrolledCourses = courses.filter((course) => enrollments.includes(course.id));
  const completedCourses = currentUser?.completedCourses || [];

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Learning library</p>
          <h2>My courses</h2>
        </div>
      </div>

      {enrolledCourses.length ? (
        <div className="courses-grid">
          {enrolledCourses.map((course) => {
            const progress = getCourseProgress(course.id);
            const isComplete = completedCourses.includes(course.id);

            return (
              <div key={course.id} className="course-card my-course-card">
                <img src={course.image} alt={course.title} className="course-card__image" />
                <div className="course-card__body">
                  <div className="course-card__meta">
                    <span>{course.category}</span>
                    <span>{isComplete ? 'Completed' : 'In progress'}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p className="course-card__description">{course.description}</p>
                  <div className="course-card__progress">
                    <div className="progress-bar">
                      <span style={{ width: `${progress.percent}%` }} />
                    </div>
                    <small>{progress.percent}% complete</small>
                  </div>
                  <div className="course-card__actions">
                    <Link to={`/courses/${course.id}`} className="btn btn-secondary">
                      Details
                    </Link>
                    <Link to={`/lesson/${course.id}/${currentUser.progress[course.id]?.lastLesson || course.lessons[0].id}`} className="btn btn-primary">
                      Continue learning
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state large">You are not enrolled in any course yet.</div>
      )}
    </div>
  );
}

export default MyCoursesPage;
