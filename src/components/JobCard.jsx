import { useNavigate } from "react-router-dom";
import "./JobCard.css";

export default function JobCard({ job, savedJobs, onSave }) {
  const navigate = useNavigate();
  const isSaved = savedJobs.some((j) => j.job_id === job.job_id);

  return (
    <div className="job-card" onClick={() => navigate(`/job/${job.job_id}`)}>
      <div className="card-top">
        <div className="company-logo">
          {job.employer_logo ? (
            <img src={job.employer_logo} alt={job.employer_name} />
          ) : (
            <span>{job.employer_name?.[0] || "?"}</span>
          )}
        </div>
        <button
          className={`save-btn ${isSaved ? "saved" : ""}`}
          onClick={(e) => { e.stopPropagation(); onSave(job); }}
        >
          {isSaved ? "★ Saved" : "☆ Save"}
        </button>
      </div>

      <h3 className="job-title">{job.job_title}</h3>
      <p className="company-name">{job.employer_name}</p>

      <div className="job-tags">
        {job.job_city && <span className="tag">📍 {job.job_city}</span>}
        <span className="tag">
          {job.job_employment_type === "FULLTIME" ? "🕒 Full Time" :
           job.job_employment_type === "PARTTIME" ? "🕒 Part Time" :
           job.job_employment_type === "CONTRACTOR" ? "🤝 Contract" : "🕒 " + job.job_employment_type}
        </span>
        {job.job_is_remote && <span className="tag remote">🌐 Remote</span>}
      </div>

      <p className="job-desc">
        {job.job_description?.slice(0, 120)}...
      </p>

      <div className="card-footer">
        <span className="posted-date">
          {job.job_posted_at_datetime_utc
            ? new Date(job.job_posted_at_datetime_utc).toLocaleDateString()
            : "Recently posted"}
        </span>
        <span className="apply-btn">View Details →</span>
      </div>
    </div>
  );
}
