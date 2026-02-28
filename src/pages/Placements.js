import React from 'react';
import './Placements.css'; // Optional external CSS
import 'bootstrap/dist/css/bootstrap.min.css';

const Placements = () => {
  return (
    <div className="bg-white text-dark">
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <span className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">PLACEMENT DRIVES</h1>
          </span>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Infosys Drive - May 2025</h5>
                <p className="card-text">
                  For final year students. Online test + virtual interview.
                </p>
                <a href="#" className="btn btn-primary">Check Details</a>
              </div>
            </div>
          </div>
          {/* Add more cards here as needed */}
        </div>
      </div>

     
    </div>
  );
};

export default Placements;
