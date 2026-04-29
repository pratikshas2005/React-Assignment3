import React, { Component } from "react";
import { Link } from "react-router-dom";

class CourseCard extends Component {
  render() {
    const { id, name, duration } = this.props.course;

    return (
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">{duration}</p>

          <Link to={`/course/${id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    );
  }
}

export default CourseCard;