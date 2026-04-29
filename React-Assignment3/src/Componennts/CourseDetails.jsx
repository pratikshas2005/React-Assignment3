import React, { Component } from "react";

class CourseDetails extends Component {
  render() {
    const path = window.location.pathname;
    const id = parseInt(path.split("/")[2]);

    const course = this.props.courses.find(c => c.id === id);

    if (!course) {
      return <h3 className="text-danger text-center mt-5">Course Not Found</h3>;
    }

    return (
      <div className="container mt-5">
        <div className="card p-4 shadow">
          <h2>{course.name}</h2>
          <p><strong>Duration:</strong> {course.duration}</p>
          <p><strong>Price:</strong> ₹{course.price}</p>

          <button
            className="btn btn-success"
            onClick={() => alert("Enrolled Successfully!")}
          >
            Enroll
          </button>
        </div>
      </div>
    );
  }
}

export default CourseDetails;