import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './JobsCategory.css'; // Optional external CSS file if needed

function JobsCategory() {
  return (
    <div className="bg-white text-dark">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand text-white fw-bold">
            
          </a>
          <a href="/" className="btn btn-danger">← Back</a>
        </div>
      </nav>

      {/* Header */}
      <header className="text-center my-5">
        <h2 className="fw-bold">Explore Jobs by Category</h2>
        <p className="text-muted">Find your dream job based on your interest and skills</p>
      </header>

      {/* Categories Grid */}
      <div className="container">
        <div className="row g-4">
          {/* IT Card */}
          <div className="col-md-4">
            <div className="card category-card h-100 shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">Information Technology</h5>
                <p className="card-text">Browse IT jobs including Developer, Analyst, DevOps & more</p>
                <a href="#" className="btn btn-primary btn-sm">View Jobs</a>
              </div>
            </div>
          </div>
          {/* Finance Card */}
          <div className="col-md-4">
            <div className="card category-card h-100 shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">Finance</h5>
                <p className="card-text">Explore job opportunities in Banking, Accounts, and Auditing</p>
                <a href="#" className="btn btn-primary btn-sm">View Jobs</a>
              </div>
            </div>
          </div>
          {/* Design Card */}
          <div className="col-md-4">
            <div className="card category-card h-100 shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title fw-bold">Design</h5>
                <p className="card-text">Creative roles in UI/UX, Graphic Design, Fashion & more</p>
                <a href="#" className="btn btn-primary btn-sm">View Jobs</a>
              </div>
            </div>
          </div>
        </div>
      </div>

     
    </div>
  );
}

export default JobsCategory;
