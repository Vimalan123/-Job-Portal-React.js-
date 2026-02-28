import React from 'react';
//import './Conferences.css'; // Link to your CSS or shared stylesheet
import 'bootstrap/dist/css/bootstrap.min.css';

const Conferences = () => {
  return (
    <div className="bg-white text-dark">
      <nav className="navbar" style={{ backgroundColor: '#0295A9' }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <span className="navbar-brand text-white fw-bold">
            <h1 className="animated-heading">CONFERENCES</h1>
          </span>
          <a href="index.html" className="btn-red">⬅ Back</a>
        </div>
      </nav>

      <div className="container my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">National AI Conference</h5>
                <p className="card-text">
                  Hosted by: IIT Madras<br />Date: 25th April
                </p>
                <a href="#" className="btn btn-primary">Join Now</a>
              </div>
            </div>
          </div>
          {/* Add more conference cards here */}
        </div>
      </div>

      
    </div>
  );
};

export default Conferences;
