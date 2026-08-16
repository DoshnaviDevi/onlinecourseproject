import { Link } from 'react-router-dom';
import { FiArrowRight, FiBookOpen, FiCheckCircle, FiClock, FiTrendingUp } from 'react-icons/fi';

function HomePage() {
  return (
    <div className="landing-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Learn with confidence</p>
          <h1>Build skills for the next chapter of your career.</h1>
          <p>
            EduBuddy helps learners discover curated courses, track progress, and keep momentum with a focused learning experience built for modern education.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">
              Get started <FiArrowRight />
            </Link>
            <Link to="/courses" className="btn btn-secondary">
              Explore courses
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>25k+</strong>
              <span>Students</span>
            </div>
            <div>
              <strong>120+</strong>
              <span>Courses</span>
            </div>
            <div>
              <strong>92%</strong>
              <span>Completion</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="dashboard-preview">
            <div className="preview-header">
              <span />
              <span />
              <span />
            </div>
            <div className="preview-card primary">
              <small>Learning progress</small>
              <strong>78%</strong>
            </div>
            <div className="preview-card">
              <small>Current course</small>
              <strong>React.js</strong>
            </div>
            <div className="preview-track">
              <span style={{ width: '76%' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <div className="feature-card">
          <FiBookOpen />
          <h3>Curated learning paths</h3>
          <p>Explore beginner to advanced programs designed to match your pace and goals.</p>
        </div>
        <div className="feature-card">
          <FiTrendingUp />
          <h3>Progress-driven growth</h3>
          <p>Track course completion, lesson milestones, and overall performance in real time.</p>
        </div>
        <div className="feature-card">
          <FiCheckCircle />
          <h3>Practical outcomes</h3>
          <p>Build confidence with structured lessons and project-ready learning experiences.</p>
        </div>
      </section>

      <section className="mini-banner">
        <div>
          <p className="eyebrow">Why students choose EduBuddy</p>
          <h2>Flexible, motivating, and structured for everyday learning.</h2>
        </div>
        <div className="mini-badge">
          <FiClock />
          <span>Self-paced learning</span>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
