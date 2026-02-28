import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import JobsCategory from "./pages/JobsCategory";
import JobsLocation from "./pages/JobsLocation";
import JobsTrending from "./pages/JobsTrending";
import JobsFresher from "./pages/JobsFresher";
import JobsRemote from "./pages/JobsRemote";
import JobsWalkin from "./pages/JobsWalkin";
import JobsInternship from "./pages/JobsInternship";
import JobsCampus from "./pages/JobsCampus";
import Conferences from "./pages/Conferences";
import Workshops from "./pages/Workshops";
import Seminars from "./pages/Seminars";
import Symposiums from "./pages/Symposiums";
import Placements from "./pages/Placements";
import Auth from "./pages/Auth";
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs-category" element={<JobsCategory />} />
        <Route path="/jobs-location" element={<JobsLocation />} />
        <Route path="/jobs-trending" element={<JobsTrending />} />
        <Route path="/jobs-fresher" element={<JobsFresher />} />
        <Route path="/jobs-remote" element={<JobsRemote />} />
        <Route path="/jobs-walkin" element={<JobsWalkin />} />
        <Route path="/jobs-internship" element={<JobsInternship />} />
        <Route path="/jobs-campus" element={<JobsCampus />} />
        <Route path="/conferences" element={<Conferences />} />
        <Route path="/workshops" element={<Workshops />} />
        <Route path="/seminars" element={<Seminars />} />
        <Route path="/symposiums" element={<Symposiums />} />
        <Route path="/placements" element={<Placements />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
 