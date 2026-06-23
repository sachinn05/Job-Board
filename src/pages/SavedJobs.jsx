import JobCard from "../components/JobCard";
import "./SavedJobs.css";

export default function SavedJobs({ savedJobs, onSave }) {
  return (
    <div className="saved-page">
      <div className="saved-header">
        <h1>Saved Jobs</h1>
        <p>{savedJobs.length} job{savedJobs.length !== 1 ? "s" : ""} saved</p>
      </div>

      <div className="saved-body">
        {savedJobs.length === 0 ? (
          <div className="empty">
            <span>⭐</span>
            <h2>No saved jobs yet</h2>
            <p>Click the Save button on any job to save it here for later.</p>
          </div>
        ) : (
          <div className="saved-grid">
            {savedJobs.map((job) => (
              <JobCard key={job.job_id} job={job} savedJobs={savedJobs} onSave={onSave} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
