import React from 'react';
//import './JobsCampus.css'; // Link to your CSS file
import 'bootstrap/dist/css/bootstrap.min.css';
import './JobsCampus.css'; // Assuming you have a CSS file for styling

const JobsCampus = () => {
  return (
    <div className="bg-white text-dark">
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <span className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">CAMPUS DRIVE</h1>
          </span>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">TCS Campus Drive</h5>
                <p className="card-text">
                  Date: 20th April<br />Location: Anna University
                </p>
                <a href="#" className="btn btn-primary">Register</a>
              </div>
            </div>
          </div>
          {/* Add more cards here */}
        </div>
      </div>

    </div>
  );
};

export default JobsCampus;
