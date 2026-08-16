import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../services/data';

function DashboardPage() {
  const { currentUser, getOverallProgress } = useAuth();
  const overallProgress = getOverallProgress();
  const enrolledCourses = currentUser?.enrollments || [];
  const recentCourses = courses.filter((course) => enrolledCourses.includes(course.id)).slice(0, 3);
  const completedCount = currentUser?.completedCourses?.length || 0;

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Welcome back, {currentUser?.name?.split(' ')[0]}!</h2>
        </div>
        <Link to="/courses" className="btn btn-primary">Browse courses</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card accent">
          <span>Total enrolled courses</span>
          <strong>{enrolledCourses.length}</strong>
        </div>
        <div className="stat-card">
          <span>Courses completed</span>
          <strong>{completedCount}</strong>
        </div>
        <div className="stat-card">
          <span>Learning progress</span>
          <strong>{overallProgress}%</strong>
        </div>
        <div className="stat-card">
          <span>Current streak</span>
          <strong>7 days</strong>
        </div>
      </div>

      <div className="content-grid dashboard-grid">
        <div className="panel-card">
          <h3>Continue learning</h3>
          {recentCourses.length ? (
            recentCourses.map((course) => (
              <div key={course.id} className="mini-course-item">
                <div>
                  <strong>{course.title}</strong>
                  <p>{course.instructor}</p>
                </div>
                <Link to={`/lesson/${course.id}/${course.lessons[0].id}`} className="btn btn-secondary btn-small">
                  Resume
                </Link>
              </div>
            ))
          ) : (
            <div className="empty-state">No courses yet. Enroll in your first learning path.</div>
          )}
        </div>

        <div className="panel-card">
          <h3>Recent courses</h3>
          <div className="list-stack">
            {recentCourses.length ? (
              recentCourses.map((course) => (
                <div key={course.id} className="list-row">
                  <div className="list-dot" />
                  <div>
                    <strong>{course.title}</strong>
                    <small>{course.duration}</small>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">Your recent learning list is empty.</div>
            )}
          </div>
        </div>
      </div>

      <div className="panel-card">
        <h3>Progress overview</h3>
        <div className="progress-list">
          {courses.filter((course) => enrolledCourses.includes(course.id)).map((course) => {
            const progressValue = currentUser?.progress?.[course.id]?.completedLessons?.length || 0;
            const totalValue = course.lessons.length;
            const percent = totalValue ? Math.round((progressValue / totalValue) * 100) : 0;
            return (
              <div key={course.id} className="progress-row">
                <div className="row-label">
                  <strong>{course.title}</strong>
                  <small>{progressValue}/{totalValue} lessons</small>
                </div>
                <div className="progress-bar">
                  <span style={{ width: `${percent}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
