import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const popularSearches = ["React Developer", "Python Developer", "Data Scientist", "UI/UX Designer", "Full Stack", "Machine Learning"];

export default function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/jobs?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-badge">🚀 AI-Powered Job Search</div>
        <h1 className="hero-title">
          Find Your Dream<br />
          <span className="gradient-text">Tech Job Today</span>
        </h1>
        <p className="hero-sub">
          Search thousands of jobs from top companies across India and worldwide.
        </p>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Job title, skills, or company..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">Search Jobs</button>
          </div>
        </form>

        <div className="popular">
          <span className="popular-label">Popular:</span>
          {popularSearches.map((s) => (
            <button key={s} className="popular-tag" onClick={() => navigate(`/jobs?q=${encodeURIComponent(s)}`)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="stats-row">
        <div className="stat"><span className="stat-num">50K+</span><span className="stat-label">Live Jobs</span></div>
        <div className="stat"><span className="stat-num">10K+</span><span className="stat-label">Companies</span></div>
        <div className="stat"><span className="stat-num">5K+</span><span className="stat-label">Remote Jobs</span></div>
        <div className="stat"><span className="stat-num">100%</span><span className="stat-label">Free to Use</span></div>
      </div>
    </div>
  );
}
