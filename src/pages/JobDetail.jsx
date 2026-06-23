import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getJobDetails } from "../services/api";
import "./JobDetail.css";

export default function JobDetail({ savedJobs, onSave }) {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const isSaved = savedJobs.some((j) => j.job_id === jobId);

  useEffect(() => {
    getJobDetails(jobId).then((data) => { setJob(data); setLoading(false); }).catch(() => setLoading(false));
  }, [jobId]);

  if (loading) return <div className="detail-loading"><div className="spinner"></div><p>Loading job details...</p></div>;
  if (!job) return <div className="detail-loading"><p>Job not found.</p></div>;

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back to Jobs</button>

      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-logo">
            {job.employer_logo
              ? <img src={job.employer_logo} alt={job.employer_name} />
              : <span>{job.employer_name?.[0]}</span>}
          </div>
          <div className="detail-title-block">
            <h1>{job.job_title}</h1>
            <p className="detail-company">{job.employer_name}</p>
            <div className="detail-tags">
              {job.job_city && <span className="tag">📍 {job.job_city}, {job.job_country}</span>}
              <span className="tag">{job.job_employment_type}</span>
              {job.job_is_remote && <span className="tag remote">🌐 Remote</span>}
            </div>
          </div>
          <div className="detail-actions">
            <button className={`save-btn ${isSaved ? "saved" : ""}`} onClick={() => onSave(job)}>
              {isSaved ? "★ Saved" : "☆ Save Job"}
            </button>
            <a href={job.job_apply_link} target="_blank" rel="noreferrer" className="apply-now-btn">
              Apply Now →
            </a>
          </div>
        </div>

        <div className="detail-body">
          <div className="section">
            <h2>Job Description</h2>
            <p className="desc-text">{job.job_description}</p>
          </div>

          {job.job_highlights?.Qualifications && (
            <div className="section">
              <h2>Qualifications</h2>
              <ul>
                {job.job_highlights.Qualifications.map((q, i) => <li key={i}>{q}</li>)}
              </ul>
            </div>
          )}

          {job.job_highlights?.Responsibilities && (
            <div className="section">
              <h2>Responsibilities</h2>
              <ul>
                {job.job_highlights.Responsibilities.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}

          {job.job_highlights?.Benefits && (
            <div className="section">
              <h2>Benefits</h2>
              <ul>
                {job.job_highlights.Benefits.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          )}
        </div>

        <div className="detail-footer">
          <a href={job.job_apply_link} target="_blank" rel="noreferrer" className="apply-now-btn big">
            Apply for this Job →
          </a>
        </div>
      </div>
    </div>
  );
}
