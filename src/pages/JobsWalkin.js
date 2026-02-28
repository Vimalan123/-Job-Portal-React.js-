import React from 'react';
import './JobsWalkin.css';  // Make sure you have this CSS file for additional styles

const JobsWalkin = () => {
  return (
    <div className="bg-white text-dark">
      {/* Navbar */}
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">WALK-IN JOBS</h1>
          </a>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      {/* Walk-in Job Cards */}
      <div className="container my-5">
        <div className="row g-4">
          {/* Job 1 */}
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Sales Executive - Walk-in</h5>
                <p className="card-text">RetailMart - Coimbatore<br />Walk-in: 15th Apr - 17th Apr</p>
                <a href="#" className="btn btn-primary">More Info</a>
              </div>
            </div>
          </div>

          {/* Add more job cards as needed */}
        </div>
      </div>

    </div>
  );
};

export default JobsWalkin;
