import React, { Component } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Componennts/Navbar";
import CourseList from "./Componennts/CourseList";
import CourseDetails from "./Componennts/CourseDetails";
import NotFound from "./Componennts/NotFound";

class App extends Component {
  constructor() {
    super();
    this.state = {
      courses: [
        { id: 1, name: "HTML Basics", duration: "4 Weeks", price: 1999 },
        { id: 2, name: "CSS Mastery", duration: "6 Weeks", price: 2499 },
        {
          id: 3,
          name: "JavaScript Fundamentals",
          duration: "8 Weeks",
          price: 3499,
        },
        { id: 4, name: "ReactJS Beginner", duration: "6 Weeks", price: 3999 },
        { id: 5, name: "ReactJS Advanced", duration: "8 Weeks", price: 4999 },
        { id: 6, name: "NodeJS & Express", duration: "7 Weeks", price: 4499 },
        { id: 7, name: "MongoDB Basics", duration: "5 Weeks", price: 2999 },
        {
          id: 8,
          name: "Full Stack Development",
          duration: "12 Weeks",
          price: 7999,
        },
        {
          id: 9,
          name: "Bootstrap & UI Design",
          duration: "3 Weeks",
          price: 1499,
        },
        { id: 10, name: "Git & GitHub", duration: "2 Weeks", price: 999 },
      ],
    };
  }

  render() {
    return (
      <div>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<CourseList courses={this.state.courses} />}
          />

          <Route
            path="/course/:id"
            element={<CourseDetails courses={this.state.courses} />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    );
  }
}

export default App;
