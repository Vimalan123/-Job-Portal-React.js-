import React from 'react';
import './JobsInternship.css'; // Optional if you have extra styles

const JobsInternship = () => {
  return (
    <div className="bg-white text-dark">
      {/* Navbar */}
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">INTERNSHIPS</h1>
          </a>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      {/* Internships Cards Section */}
      <div className="container my-5">
        <div className="row g-4">
          {/* Internship Card */}
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Web Development Intern</h5>
                <p className="card-text">
                  InnoTech - Remote<br />
                  Duration: 3 Months
                </p>
                <a href="#" className="btn btn-primary">Apply Now</a>
              </div>
            </div>
          </div>
          {/* Add more internship cards as needed */}
        </div>
      </div>

     
    </div>
  );
};

export default JobsInternship;
