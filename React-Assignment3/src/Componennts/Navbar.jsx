import React, { Component } from "react";
import { Link } from "react-router-dom";

class Navbar extends Component {
  render() {
    return (
      <nav className="navbar navbar-dark bg-primary px-4">
        <h4 className="text-white">Student Course Portal</h4>
        <Link to="/" className="btn btn-light">Home</Link>
      </nav>
    );
  }
}

export default Navbar;