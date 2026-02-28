import React from 'react';
import './JobsRemote.css';  // Make sure you have this CSS file for additional styles

const JobsRemote = () => {
  return (
    <div className="bg-white text-dark">
      {/* Navbar */}
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">WORK FROM HOME</h1>
          </a>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      {/* Work From Home Job Cards */}
      <div className="container my-5">
        <div className="row g-4">
          {/* Job 1 */}
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Remote Data Entry</h5>
                <p className="card-text">RemoteTech - Anywhere<br />Flexible hours</p>
                <a href="#" className="btn btn-primary">Apply Now</a>
              </div>
            </div>
          </div>

          {/* Add more job cards as needed */}
        </div>
      </div>

     
    </div>
  );
};

export default JobsRemote;
