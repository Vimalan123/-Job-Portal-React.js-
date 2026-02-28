import React from 'react';
import './JobsLocation.css';  // Make sure you have this CSS file for styles

const JobsLocation = () => {
  return (
    <div className="bg-white text-dark">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand text-white fw-bold">
            
          </a>
          <a href="index.html" className="btn-red">← Back</a>
        </div>
      </nav>

      {/* Header */}
      <header className="text-center my-5">
        <h2 className="fw-bold">Find Jobs by Location</h2>
        <p className="text-muted">Explore jobs based in top cities and districts</p>
      </header>

      {/* Location Grid */}
      <div className="container">
        <div className="row g-4">
          {/* Chennai */}
          <div className="col-md-4">
            <div className="card location-card shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">Chennai</h5>
                <p className="card-text">IT, Manufacturing, Healthcare and more</p>
                <a href="#" className="btn btn-primary btn-sm">View Jobs</a>
              </div>
            </div>
          </div>

          {/* Coimbatore */}
          <div className="col-md-4">
            <div className="card location-card shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">Coimbatore</h5>
                <p className="card-text">Textile, Engineering, Startups and more</p>
                <a href="#" className="btn btn-primary btn-sm">View Jobs</a>
              </div>
            </div>
          </div>

          {/* Madurai */}
          <div className="col-md-4">
            <div className="card location-card shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">Madurai</h5>
                <p className="card-text">Sales, BPO, Education, Tech support</p>
                <a href="#" className="btn btn-primary btn-sm">View Jobs</a>
              </div>
            </div>
          </div>

          {/* Add more cities here if needed */}
        </div>
      </div>

     
    </div>
  );
};

export default JobsLocation;
