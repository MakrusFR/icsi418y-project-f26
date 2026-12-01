import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockJobs } from '../Dashboard/mock_jobs';
import '../Dashboard/st_dashboard.component.css';
import '../Dashboard/job_card.component.css';
import './guest.component.css';

export const GuestListings = () => {
  const navigate = useNavigate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const openJobs = mockJobs.filter(job =>
    new Date(job.deadline + 'T23:59:59') >= today &&
    job.status !== 'closed'
  );

  const requireLogin = () => {
    if (window.confirm('Please sign in or create an account to continue.')) {
      navigate('/');
    }
  };

  return (
    <div className="dash-shell">
      <header className="dash-topbar">
        <div className="brand">
          <span className="brand-mark">FP</span>
          <span className="brand-name">FootPrint</span>
        </div>

        <div className="topbar-right">
          <button className="btn-ghost" onClick={() => navigate('/')}>
            Sign in
          </button>
          <button className="btn-primary"
            onClick={() => navigate('/register')}>
            Sign up
          </button>
        </div>
      </header>

      <main className="guest-main">
        <h1>Explore Job Opportunities</h1>
        <p>Browse available jobs without creating an account.</p>
        <p className="guest-count">{openJobs.length} open positions</p>

        <div className="job-grid">
          {openJobs.map(job => (
            <article className="job-card" key={job.id}>
              <header className="job-card-head">
                <div className="job-card-logo"
                  style={{ background: job.logoColor }}>
                  {job.company.charAt(0)}
                </div>
                <div className="job-card-title">
                  <h3>{job.title}</h3>
                  <p>{job.company} • {job.location}</p>
                </div>
              </header>

              <p className="job-card-desc">{job.description}</p>
              <p><strong>{job.salary}</strong></p>
              <p>Deadline: {job.deadline}</p>

              <div className="guest-actions">
                <button className="btn-primary" onClick={requireLogin}>
                  Apply
                </button>
                <button className="btn-secondary" onClick={requireLogin}>
                  Save
                </button>
              </div>
            </article>
          ))}
        </div>

        {openJobs.length === 0 && (
          <p>No open job listings are currently available.</p>
        )}
      </main>
    </div>
  );
};
