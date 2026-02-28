import { useState } from "react";

const Home = () => {
  const [uploadMsg, setUploadMsg] = useState("");

  const uploadResume = () => {
    const input = document.getElementById("resumeInput");
    if (input.files.length > 0) {
      setUploadMsg("Resume uploaded successfully!");
    } else {
      setUploadMsg("Please select a file to upload.");
    }
  };

  const downloadPDF = () => {
    const link = document.createElement('a');
    link.href = "/sample.pdf";
    link.download = "JobDescription.pdf";
    link.click();
  };

  return (
    <div className="bg-white text-dark">
      <div className="container text-center my-5">
        <h2><span className="typed-text">Apply with One Click To Find the Dream Job</span><span className="cursor"></span></h2>
      </div>

      {/* Filters */}
      <div className="container mb-4">
        <div className="row g-2">
          <div className="col-md-4">
            <label htmlFor="districtFilter" className="form-label">Filter by District</label>
            <select className="form-select" id="districtFilter">
              <option value="">All Districts</option>
              <option value="Chennai">Chennai</option>
              <option value="Coimbatore">Coimbatore</option>
              <option value="Madurai">Madurai</option>
            </select>
          </div>
          <div className="col-md-4">
            <label htmlFor="sectorFilter" className="form-label">Filter by Sector</label>
            <select className="form-select" id="sectorFilter">
              <option value="">All Sectors</option>
              <option value="Private">Private</option>
              <option value="Government">Government</option>
            </select>
          </div>
          <div className="col-md-4">
            <label htmlFor="categoryFilter" className="form-label">Filter by Category</label>
            <select className="form-select" id="categoryFilter">
              <option value="">All Categories</option>
              <option value="IT">IT</option>
              <option value="Finance">Finance</option>
              <option value="Design">Design</option>
            </select>
          </div>
        </div>
      </div>

      {/* Jobs section */}
      <div className="container mt-2">
        <div className="row" id="job-list">
          {/* Jobs will be injected here */}
        </div>
      </div>

      {/* Saved Jobs */}
      <div className="container my-5">
        <h4 className="mb-3">Saved Jobs</h4>
        <div className="row" id="saved-jobs">
          {/* Saved jobs shown here */}
        </div>
      </div>

      {/* Resume upload */}
      <div className="container my-5">
        <h4 className="mb-3">Upload Your Resume (PDF)</h4>
        <form>
          <div className="mb-3">
            <input type="file" id="resumeInput" accept="application/pdf" className="form-control" />
          </div>
          <button type="button" className="btn btn-success" onClick={uploadResume}>Upload</button>
        </form>
        <div id="uploadMsg" className="mt-3 fw-bold">{uploadMsg}</div>
      </div>

      {/* Download Job Description */}
      <div className="container my-5">
        <h4 className="mb-3">Download Job Description</h4>
        <button className="btn btn-outline-primary" onClick={downloadPDF}>Download Sample PDF</button>
      </div>
    </div>
  );
};

export default Home;
