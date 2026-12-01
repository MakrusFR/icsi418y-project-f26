
import React, { useEffect } from 'react';
import './job_detail_modal.component.css';

export const JobDetailModal = ({ job, saved, applied, onClose, onSave, onApply }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${job.title} at ${job.company}`}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <header className="modal-head">
          <div
            className="modal-logo"
            style={{ background: job.logoColor }}
            aria-hidden
          >
            {job.company.charAt(0)}
          </div>
          <div>
            <h2>{job.title}</h2>
            <p className="modal-company">
              {job.company} · {job.location} · {job.type}
            </p>
            <p className="modal-salary">{job.salary}</p>
          </div>
        </header>

        <div className="modal-chips">
          <span className="chip chip-type">{job.type}</span>
          <span className="chip chip-exp">{job.experience}</span>
          {job.tags.map(t => (
            <span key={t} className="chip chip-tag">{t}</span>
          ))}
        </div>

        <section className="modal-section">
          <h3>About this role</h3>
          <p>{job.description}</p>
        </section>

        <section className="modal-section">
          <h3>Requirements</h3>
          <ul>
            {job.requirements.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>

        <section className="modal-section">
          <h3>Benefits</h3>
          <ul>
            {job.benefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>

        <section className="modal-section modal-meta">
          <div>
            <span className="label">Posted</span>
            <span>{job.posted}</span>
          </div>
          <div>
            <span className="label">Apply by</span>
            <span>{new Date(job.deadline).toLocaleDateString()}</span>
          </div>
        </section>

        <footer className="modal-foot">
          <button
            className="btn-secondary"
            onClick={() => onSave(job)}
          >
            {saved ? '★ Saved' : '☆ Save'}
          </button>
          <div className="modal-foot-right">
            <button className="btn-secondary" onClick={onClose}>
              Close
            </button>
            {applied ? (
              <button className="btn-primary" disabled>
                Applied ✓
              </button>
            ) : (
              <button className="btn-primary" onClick={() => onApply(job)}>
                Apply now
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
};