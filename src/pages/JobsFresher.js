import React from 'react';
import './JobsFresher.css';  // Make sure you have this CSS file for additional styles

const JobsFresher = () => {
  return (
    <div className="bg-white text-dark">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <a className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">Freshers</h1>
          </a>
          <a href="index.html" className="btn-red">← Back</a>
        </div>
      </nav>

      {/* Header */}
      <header className="text-center my-5">
        <h2 className="fw-bold">🌱 Jobs for Freshers</h2>
        <p className="text-muted">Find your first job and start your career journey!</p>
      </header>

      {/* Fresher Job Cards */}
      <div className="container">
        <div className="row g-4">
          {/* Job 1 */}
          <div className="col-md-4">
            <div className="card job-card border-0 shadow-sm">
              <div className="card-body text-center">
                <div className="job-icon mb-3"><i className="bi bi-laptop"></i></div>
                <h5 className="card-title fw-bold">Junior Web Developer</h5>
                <p className="text-muted">Company: WebGenics</p>
                <p>Skills: HTML, CSS, JavaScript</p>
                <a href="#" className="btn btn-outline-primary btn-sm">Apply Now</a>
              </div>
            </div>
          </div>

          {/* Job 2 */}
          <div className="col-md-4">
            <div className="card job-card border-0 shadow-sm">
              <div className="card-body text-center">
                <div className="job-icon mb-3"><i className="bi bi-bar-chart"></i></div>
                <h5 className="card-title fw-bold">Business Analyst Intern</h5>
                <p className="text-muted">Company: BizGrow</p>
                <p>Skills: Excel, PPT, Communication</p>
                <a href="#" className="btn btn-outline-primary btn-sm">Apply Now</a>
              </div>
            </div>
          </div>

          {/* Job 3 */}
          <div className="col-md-4">
            <div className="card job-card border-0 shadow-sm">
              <div className="card-body text-center">
                <div className="job-icon mb-3"><i className="bi bi-brush"></i></div>
                <h5 className="card-title fw-bold">Graphic Designer</h5>
                <p className="text-muted">Company: Creatix Media</p>
                <p>Skills: Photoshop, Canva, Figma</p>
                <a href="#" className="btn btn-outline-primary btn-sm">Apply Now</a>
              </div>
            </div>
          </div>

          {/* Add more fresher jobs here if needed */}
        </div>
      </div>

     
    </div>
  );
};

export default JobsFresher;
