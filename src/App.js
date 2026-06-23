import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import SavedJobs from "./pages/SavedJobs";
import "./App.css";

export default function App() {
  const [savedJobs, setSavedJobs] = useState([]);

  const handleSave = (job) => {
    setSavedJobs((prev) =>
      prev.some((j) => j.job_id === job.job_id)
        ? prev.filter((j) => j.job_id !== job.job_id)
        : [...prev, job]
    );
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs savedJobs={savedJobs} onSave={handleSave} />} />
        <Route path="/job/:jobId" element={<JobDetail savedJobs={savedJobs} onSave={handleSave} />} />
        <Route path="/saved" element={<SavedJobs savedJobs={savedJobs} onSave={handleSave} />} />
      </Routes>
    </BrowserRouter>
  );
}
