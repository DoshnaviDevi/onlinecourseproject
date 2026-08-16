import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../services/data';

function LessonPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { currentUser, markLessonComplete } = useAuth();

  const course = courses.find((item) => item.id === courseId);
  const lessonIndex = course?.lessons.findIndex((lesson) => lesson.id === lessonId) ?? -1;
  const lesson = course?.lessons[lessonIndex];
  const previousLesson = course?.lessons[lessonIndex - 1];
  const nextLesson = course?.lessons[lessonIndex + 1];

  const isCompleted = useMemo(() => {
    if (!course || !currentUser) return false;
    return (currentUser.progress?.[course.id]?.completedLessons || []).includes(lesson?.id);
  }, [course, currentUser, lesson]);

  if (!course || !lesson) {
    return <div className="empty-state large">Lesson not found.</div>;
  }

  const handleComplete = () => {
    markLessonComplete(course.id, lesson.id);
  };

  const moveToLesson = (targetLesson) => {
    if (!targetLesson) return;
    navigate(`/lesson/${course.id}/${targetLesson.id}`);
  };

  return (
    <div className="page-section lesson-page">
      <div className="lesson-header">
        <div>
          <p className="eyebrow">{course.title}</p>
          <h2>{lesson.title}</h2>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleComplete}>
          {isCompleted ? 'Completed' : 'Mark as completed'}
        </button>
      </div>

      <div className="lesson-layout">
        <div className="lesson-video">
          <div className="video-placeholder">
            <span>Video lesson</span>
          </div>
        </div>

        <div className="lesson-content panel-card">
          <h3>Lesson overview</h3>
          <p>{lesson.description}</p>
          <div className="lesson-points">
            <div>
              <strong>Objective</strong>
              <span>Learn practical concepts and apply them to projects and exercises.</span>
            </div>
            <div>
              <strong>Focus</strong>
              <span>Build confidence with clear, structured explanations and examples.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lesson-controls">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={!previousLesson}
          onClick={() => moveToLesson(previousLesson)}
        >
          Previous lesson
        </button>

        <Link to={`/courses/${course.id}`} className="btn btn-secondary">
          Course overview
        </Link>

        <button
          type="button"
          className="btn btn-primary"
          disabled={!nextLesson}
          onClick={() => moveToLesson(nextLesson)}
        >
          Next lesson
        </button>
      </div>
    </div>
  );
}

export default LessonPage;
