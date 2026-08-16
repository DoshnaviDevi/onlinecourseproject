import { useAuth } from '../context/AuthContext';
import { courses } from '../services/data';

function ProgressPage() {
  const { currentUser, getCourseProgress, getOverallProgress } = useAuth();
  const overallProgress = getOverallProgress();
  const completedCourses = currentUser?.completedCourses?.length || 0;
  const completedLessons = currentUser?.enrollments.reduce((total, courseId) => {
    const course = courses.find((item) => item.id === courseId);
    if (!course) return total;
    const completed = currentUser.progress?.[courseId]?.completedLessons?.length || 0;
    return total + completed;
  }, 0) || 0;

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Performance</p>
          <h2>Progress report</h2>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card accent">
          <span>Overall progress</span>
          <strong>{overallProgress}%</strong>
        </div>
        <div className="stat-card">
          <span>Completed lessons</span>
          <strong>{completedLessons}</strong>
        </div>
        <div className="stat-card">
          <span>Completed courses</span>
          <strong>{completedCourses}</strong>
        </div>
        <div className="stat-card">
          <span>Active courses</span>
          <strong>{currentUser?.enrollments.length || 0}</strong>
        </div>
      </div>

      <div className="progress-container">
        {currentUser?.enrollments.map((courseId) => {
          const course = courses.find((item) => item.id === courseId);
          if (!course) return null;
          const progress = getCourseProgress(courseId);
          return (
            <div key={courseId} className="panel-card progress-card">
              <div className="row-label">
                <strong>{course.title}</strong>
                <small>{progress.completedLessons}/{progress.totalLessons} lessons</small>
              </div>
              <div className="progress-bar">
                <span style={{ width: `${progress.percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProgressPage;
