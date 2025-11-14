import React from "react";
import "./Home.css"; // ✅ MUST be correct path

const Home = () => {
  return (
    <div className="home-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">StudentApp</div>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#students">Students</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Welcome to Student Management System</h1>
        <p>Manage students, marks & details easily.</p>

        <button
          className="get-started-btn"
          onClick={() => (window.location.href = "/add")}
        >
          Get Started
        </button>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <h2>About</h2>
        <p>This system helps teachers manage student records easily.</p>
      </section>

      {/* FEATURES */}
      <section className="section" id="features">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-card">Add Students</div>
          <div className="feature-card">Edit Information</div>
          <div className="feature-card">View Marks</div>
          <div className="feature-card">Generate Grades</div>
        </div>
      </section>

      {/* STUDENTS */}
      <section className="section" id="students">
        <h2>Students</h2>
        <button
          className="view-students-btn"
          onClick={() => (window.location.href = "/students")}
        >
          View Student List
        </button>
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <h2>Contact</h2>
        <p>Email: admin@studentapp.com</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2025 StudentApp. All rights reserved.
      </footer>

    </div>
  );
};

export default Home;
