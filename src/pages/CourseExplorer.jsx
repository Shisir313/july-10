import { courses } from '../data/courses';
import CourseCard from '../components/CourseCard';

const CourseExplorer = () => {
  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Discover your next skill</p>
          <h1>Explore courses designed for modern learners.</h1>
          <p className="hero-text">
            Choose from handpicked programs in design, development, business, and AI.
          </p>
        </div>
        <div className="hero-panel">
          <div className="hero-stat">
            <strong>8+</strong>
            <span>Curated courses</span>
          </div>
          <div className="hero-stat">
            <strong>4.8★</strong>
            <span>Average rating</span>
          </div>
          <div className="hero-stat">
            <strong>100%</strong>
            <span>Practical learning</span>
          </div>
        </div>
      </header>

      <section className="toolbar">
        <div className="search-box">
          <span>🔎</span>
          <input type="text" placeholder="Search courses" />
        </div>
        <div className="filter-row">
          <button className="filter-pill active">All</button>
          <button className="filter-pill">Design</button>
          <button className="filter-pill">Development</button>
          <button className="filter-pill">Business</button>
        </div>
      </section>

      <section className="course-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </section>
    </div>
  );
};

export default CourseExplorer;
