import React from 'react';
//import './JobsTrending.css';  // Make sure you have this CSS file for additional styles

const JobsTrending = () => {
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
        <h2 className="fw-bold">🔥 Trending Jobs</h2>
        <p className="text-muted">Most applied and most viewed jobs recently</p>
      </header>

      {/* Trending Jobs */}
      <div className="container">
        <div className="row g-4">
          {/* Job 1 */}
          <div className="col-md-4">
            <div className="card job-card shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold">Frontend Developer <span className="badge badge-popular">Popular</span></h5>
                <p className="card-text text-muted">Company: TechWave Solutions</p>
                <p className="card-text">Skills: HTML, CSS, JavaScript, React</p>
                <a href="#" className="btn btn-outline-primary btn-sm">Apply Now</a>
              </div>
            </div>
          </div>

          {/* Job 2 */}
          <div className="col-md-4">
            <div className="card job-card shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold">Data Analyst <span className="badge bg-success">Hot</span></h5>
                <p className="card-text text-muted">Company: DataMinds Inc.</p>
                <p className="card-text">Skills: Python, Excel, SQL, Tableau</p>
                <a href="#" className="btn btn-outline-primary btn-sm">Apply Now</a>
              </div>
            </div>
          </div>

          {/* Job 3 */}
          <div className="col-md-4">
            <div className="card job-card shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold">UI/UX Designer <span className="badge bg-info text-dark">Trending</span></h5>
                <p className="card-text text-muted">Company: Creatix Studio</p>
                <p className="card-text">Skills: Figma, Adobe XD, UX Research</p>
                <a href="#" className="btn btn-outline-primary btn-sm">Apply Now</a>
              </div>
            </div>
          </div>

          {/* Add more jobs here if needed */}
        </div>
      </div>

    
    </div>
  );
};

export default JobsTrending;
