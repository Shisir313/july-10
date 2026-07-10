const CourseCard = ({ course }) => {
  return (
    <article className="card">
      <div className="card-image-wrap">
        <img src={course.image} alt={course.title} className="card-image" />
        <span className="card-badge">{course.badge}</span>
      </div>

      <div className="card-content">
        <div className="card-top-row">
          <span className="pill">{course.category}</span>
          <span className="pill muted">{course.difficulty}</span>
        </div>

        <h3>{course.title}</h3>
        <p className="instructor">by {course.instructor}</p>
        <p className="description">{course.description}</p>

        <div className="meta-row">
          <span>⭐ {course.rating}</span>
          <span>{course.students} learners</span>
          <span>{course.duration}</span>
        </div>

        <div className="card-footer">
          <div>
            <p className="price">{course.price}</p>
            <p className="discount">{course.discount}</p>
          </div>
          <button className="enroll-btn">Enroll Now</button>
        </div>
      </div>
    </article>
  );
};

export default CourseCard;
