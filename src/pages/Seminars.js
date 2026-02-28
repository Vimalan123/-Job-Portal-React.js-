import React from 'react';
//import './Seminar.css'; // or your shared style.css
import 'bootstrap/dist/css/bootstrap.min.css';

const Seminar = () => {
  return (
    <div className="bg-white text-dark">
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <span className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">SEMINARS</h1>
          </span>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Seminar on Cloud Security</h5>
                <p className="card-text">
                  Date: 30th April<br />Platform: Google Meet
                </p>
                <a href="#" className="btn btn-primary">Register Free</a>
              </div>
            </div>
          </div>
          {/* You can add more seminar cards here */}
        </div>
      </div>

      
    </div>
  );
};

export default Seminar;
