import { Link } from "react-router-dom";
import './Navbar.css'; // Create if needed for specific navbar styles

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg" style={{ background: "linear-gradient(to right, #1d4e89, #3c78c9)" }}>
      <div className="container-fluid">
        <Link to="/" className="navbar-brand text-white fw-bold">
          <h1 className="animated-heading">JOBS PORTAL</h1>
        </Link>

        <div className="d-flex align-items-center ms-auto">
          <div className="dropdown me-3">
            <button className="nav-link dropdown-toggle text-white bg-transparent border-0" data-bs-toggle="dropdown">
              Private Jobs
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><Link className="dropdown-item" to="/jobs-category">Jobs by Category</Link></li>
              <li><Link className="dropdown-item" to="/jobs-location">Jobs by Location</Link></li>
              <li><Link className="dropdown-item" to="/jobs-trending">Trending Jobs</Link></li>
              <li><Link className="dropdown-item" to="/jobs-fresher">Fresher Jobs</Link></li>
              <li><Link className="dropdown-item" to="/jobs-remote">Work From Home</Link></li>
              <li><Link className="dropdown-item" to="/jobs-walkin">Walkin Jobs</Link></li>
              <li><Link className="dropdown-item" to="/jobs-internship">Internship</Link></li>
              <li><Link className="dropdown-item" to="/jobs-campus">Campus Drive</Link></li>
            </ul>
          </div>

          <div className="dropdown me-3">
            <button className="nav-link dropdown-toggle text-white bg-transparent border-0" data-bs-toggle="dropdown">
              Students Corner
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><Link className="dropdown-item" to="/conferences">Conferences</Link></li>
              <li><Link className="dropdown-item" to="/workshops">Workshops</Link></li>
              <li><Link className="dropdown-item" to="/seminars">Seminars</Link></li>
              <li><Link className="dropdown-item" to="/symposiums">Symposiums</Link></li>
              <li><Link className="dropdown-item" to="/placements">Placement Drive</Link></li>
            </ul>
          </div>

          <div className="dropdown">
            <button className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center" 
              id="loginDropdown" data-bs-toggle="dropdown"
              style={{ width: "40px", height: "40px", fontSize: "24px", fontWeight: "bold", boxShadow: "0 0 8px rgba(255,255,255,0.6)" }}>
              &#8942;
            </button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="loginDropdown">
              <li><Link className="dropdown-item" to="/auth#login-tab">Student Login</Link></li>
              <li><Link className="dropdown-item" to="/auth#login-tab">Recruiter Login</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
