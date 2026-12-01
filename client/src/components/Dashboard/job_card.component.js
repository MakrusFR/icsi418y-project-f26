
import React from 'react';
import './job_card.component.css';

export const JobCard = ({ job, saved, applied, onSave, onOpen }) => {
  return (
    <article className="job-card" onClick={() => onOpen(job)}>
      <header className="job-card-head">
        <div
          className="job-card-logo"
          style={{ background: job.logoColor }}
          aria-hidden
        >
          {job.company.charAt(0)}
        </div>

        <div className="job-card-title">
          <h3>{job.title}</h3>
          <p className="job-card-company">
            {job.company} <span className="dot">•</span> {job.location}
          </p>
        </div>

        <button
          type="button"
          className={`bookmark ${saved ? 'saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onSave(job);
          }}
          aria-label={saved ? 'Remove from saved' : 'Save job'}
          title={saved ? 'Remove from saved' : 'Save job'}
        >
          {saved ? '★' : '☆'}
        </button>
      </header>

      <p className="job-card-desc">{job.description}</p>

      <div className="job-card-chips">
        <span className="chip chip-type">{job.type}</span>
        <span className="chip chip-exp">{job.experience}</span>
        {job.tags.slice(0, 2).map(t => (
          <span key={t} className="chip chip-tag">{t}</span>
        ))}
      </div>

      <footer className="job-card-foot">
        <div className="job-card-salary">
          <strong>{job.salary}</strong>
          <span className="posted">· Posted {job.posted}</span>
        </div>
        <div className="job-card-actions">
          {applied ? (
            <span className="badge badge-applied">Applied</span>
          ) : (
            <button
              type="button"
              className="btn-primary small"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(job);
              }}
            >
              View job
            </button>
          )}
        </div>
      </footer>
    </article>
  );
};