import React from 'react';
//import './Symposiums.css'; // or your common style.css
import 'bootstrap/dist/css/bootstrap.min.css';

const Symposiums = () => {
  return (
    <div className="bg-white text-dark">
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <span className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">SYMPOSIUMS</h1>
          </span>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Techno Spark 2K25</h5>
                <p className="card-text">
                  Dept: CSE<br />
                  Date: 5th May<br />
                  Location: PSG Tech
                </p>
                <a href="#" className="btn btn-primary">View Details</a>
              </div>
            </div>
          </div>
          {/* Add more symposium cards here */}
        </div>
      </div>

      
    </div>
  );
};

export default Symposiums;
