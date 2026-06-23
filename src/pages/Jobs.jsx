import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchJobs } from "../services/api";
import JobCard from "../components/JobCard";
import "./Jobs.css";

const jobTypes = ["All", "FULLTIME", "PARTTIME", "CONTRACTOR", "INTERN"];

export default function Jobs({ savedJobs, onSave }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [filter, setFilter] = useState("All");

  const fetchJobs = async (q) => {
    if (!q.trim()) return;
    setLoading(true); setError("");
    try {
      const data = await searchJobs(q);
      setJobs(data || []);
    } catch {
      setError("Could not load jobs. Please try again.");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) { setQuery(q); fetchJobs(q); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ q: query });
    fetchJobs(query);
  };

  const filtered = filter === "All" ? jobs : jobs.filter((j) => j.job_employment_type === filter);

  return (
    <div className="jobs-page">
      <div className="jobs-header">
        <form className="jobs-search" onSubmit={handleSearch}>
          <input
            type="text" value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs, skills, companies..."
            className="jobs-search-input"
          />
          <button type="submit" className="jobs-search-btn">Search</button>
        </form>

        <div className="filter-row">
          {jobTypes.map((t) => (
            <button key={t} className={`filter-btn ${filter === t ? "active" : ""}`} onClick={() => setFilter(t)}>
              {t === "FULLTIME" ? "Full Time" : t === "PARTTIME" ? "Part Time" : t === "CONTRACTOR" ? "Contract" : t === "INTERN" ? "Internship" : t}
            </button>
          ))}
        </div>
      </div>

      <div className="jobs-body">
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Finding best jobs for you...</p>
          </div>
        )}

        {error && <div className="error-msg">⚠️ {error}</div>}

        {!loading && !error && filtered.length === 0 && query && (
          <div className="empty">
            <span>🔍</span>
            <p>No jobs found. Try a different search!</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && !query && (
          <div className="empty">
            <span>💼</span>
            <p>Search for jobs above to get started!</p>
          </div>
        )}

        <div className="jobs-grid">
          {filtered.map((job) => (
            <JobCard key={job.job_id} job={job} savedJobs={savedJobs} onSave={onSave} />
          ))}
        </div>

        {!loading && filtered.length > 0 && (
          <p className="results-count">{filtered.length} jobs found</p>
        )}
      </div>
    </div>
  );
}
