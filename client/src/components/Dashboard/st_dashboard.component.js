import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { JobCard } from './job_card.component';
import { JobDetailModal } from './job_detail_modal.component';
import { Sidebar } from './sidebar.component';
import { mockJobs } from './mock_jobs';
import './st_dashboard.component.css';

export const Welcome = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const displayName = name
    ? name.charAt(0).toUpperCase() + name.slice(1)
    : 'Student';

  const [activeTab, setActiveTab] = useState('browse'); // browse | saved | applied
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    experience: '',
    minSalary: ''
  });
  const [selectedJob, setSelectedJob] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [toast, setToast] = useState(null);

  const [savedIds, setSavedIds] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('fp_savedJobs') || '[]'));
    } catch {
      return new Set();
    }
  });

  const [applications, setApplications] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fp_applications') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('fp_savedJobs', JSON.stringify([...savedIds]));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('fp_applications', JSON.stringify(applications));
  }, [applications]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type, key: Date.now() });
    setTimeout(() => setToast(null), 2200);
  };

  const toggleSave = (job) => {
    setSavedIds(prev => {
      const next = new Set(prev);
      if (next.has(job.id)) {
        next.delete(job.id);
        showToast('Removed from saved', 'info');
      } else {
        next.add(job.id);
        showToast('Job saved for later');
      }
      return next;
    });
  };

  const applyJob = (job) => {
    if (applications.some(a => a.jobId === job.id)) {
      showToast('You already applied to this job', 'info');
      return;
    }
    setApplications(prev => [
      ...prev,
      { jobId: job.id, appliedAt: new Date().toISOString(), status: 'Pending review' }
    ]);
    showToast(`Application submitted to ${job.company}`);
    setSelectedJob(null);
  };

  const withdrawJob = (jobId) => {
    if (!window.confirm('Withdraw this application?')) return;
    setApplications(prev => prev.filter(a => a.jobId !== jobId));
    showToast('Application withdrawn', 'info');
  };

  const appliedIds = useMemo(
    () => new Set(applications.map(a => a.jobId)),
    [applications]
  );

  const filteredJobs = useMemo(() => {
    return mockJobs.filter(j => {
      if (search) {
        const s = search.toLowerCase();
        const hay =
          j.title + ' ' + j.company + ' ' + j.description + ' ' + j.tags.join(' ');
        if (!hay.toLowerCase().includes(s)) return false;
      }
      if (filters.location && j.location !== filters.location) return false;
      if (filters.type && j.type !== filters.type) return false;
      if (filters.experience && j.experience !== filters.experience) return false;
      if (filters.minSalary && j.salaryValue < Number(filters.minSalary)) return false;
      return true;
    });
  }, [search, filters]);

  const savedJobs = mockJobs.filter(j => savedIds.has(j.id));
  const appliedJobs = applications
    .map(a => ({ ...a, job: mockJobs.find(j => j.id === a.jobId) }))
    .filter(a => a.job);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  const clearFilters = () =>
    setFilters({ location: '', type: '', experience: '', minSalary: '' });

  return (
    <div className="dash-shell">
      {/* ── TOP BAR ── */}
      <header className="dash-topbar">
        <div className="topbar-left">
          <button
            className="icon-btn only-mobile"
            onClick={() => setShowMobileFilters(v => !v)}
            aria-label="Toggle filters"
          >
            ☰
          </button>
          <div className="brand">
            <span className="brand-mark">FP</span>
            <span className="brand-name">FootPrint</span>
          </div>
        </div>

        <div className="topbar-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by title, company, or keyword"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')} aria-label="Clear">
              ✕
            </button>
          )}
        </div>

        <div className="topbar-right">
          <div className="user-chip">
            <div className="avatar">{displayName.charAt(0)}</div>
            <span className="user-name">Hi, {displayName}</span>
          </div>
          <button className="btn-ghost" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </header>

      {/* ── TABS ── */}
      <nav className="dash-tabs">
        {[
          { id: 'browse', label: 'Browse Jobs', count: filteredJobs.length },
          { id: 'saved', label: 'Saved', count: savedJobs.length },
          { id: 'applied', label: 'Applied', count: appliedJobs.length }
        ].map(t => (
          <button
            key={t.id}
            className={`tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
            <span className="tab-count">{t.count}</span>
          </button>
        ))}
      </nav>

      {/* ── BODY ── */}
      <div className="dash-body">
        {activeTab === 'browse' && (
          <>
            <div
              className={`sidebar-backdrop ${showMobileFilters ? 'show' : ''}`}
              onClick={() => setShowMobileFilters(false)}
            />
            <aside className={`dash-sidebar ${showMobileFilters ? 'open' : ''}`}>
              <Sidebar
                filters={filters}
                setFilters={setFilters}
                onClear={clearFilters}
                onClose={() => setShowMobileFilters(false)}
              />
            </aside>
          </>
        )}

        <main className="dash-main">
          {/* BROWSE */}
          {activeTab === 'browse' && (
            <>
              <div className="main-head">
                <h2>
                  {filteredJobs.length}{' '}
                  {filteredJobs.length === 1 ? 'job' : 'jobs'} found
                </h2>
                <span className="muted">
                  Showing open positions matching your filters
                </span>
              </div>

              {filteredJobs.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🔎</div>
                  <h3>No jobs match your search</h3>
                  <p>Try clearing filters or using different keywords.</p>
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      setSearch('');
                      clearFilters();
                    }}
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="job-grid">
                  {filteredJobs.map(job => (
                    <JobCard
                      key={job.id}
                      job={job}
                      saved={savedIds.has(job.id)}
                      applied={appliedIds.has(job.id)}
                      onSave={toggleSave}
                      onOpen={setSelectedJob}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* SAVED */}
          {activeTab === 'saved' && (
            <>
              <div className="main-head">
                <h2>Saved jobs</h2>
                <span className="muted">{savedJobs.length} saved</span>
              </div>

              {savedJobs.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">💾</div>
                  <h3>No saved jobs yet</h3>
                  <p>Tap the bookmark icon on a job card to save it for later.</p>
                  <button
                    className="btn-secondary"
                    onClick={() => setActiveTab('browse')}
                  >
                    Browse jobs
                  </button>
                </div>
              ) : (
                <div className="job-grid">
                  {savedJobs.map(job => (
                    <JobCard
                      key={job.id}
                      job={job}
                      saved
                      applied={appliedIds.has(job.id)}
                      onSave={toggleSave}
                      onOpen={setSelectedJob}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {/* APPLIED */}
          {activeTab === 'applied' && (
            <>
              <div className="main-head">
                <h2>Applications</h2>
                <span className="muted">{appliedJobs.length} total</span>
              </div>

              {appliedJobs.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📄</div>
                  <h3>No applications yet</h3>
                  <p>Once you apply to a job, it will appear here.</p>
                  <button
                    className="btn-secondary"
                    onClick={() => setActiveTab('browse')}
                  >
                    Find jobs
                  </button>
                </div>
              ) : (
                <div className="applied-list">
                  {appliedJobs.map(a => (
                    <div key={a.jobId} className="applied-row">
                      <div className="applied-main">
                        <div
                          className="applied-logo"
                          style={{ background: a.job.logoColor }}
                        >
                          {a.job.company.charAt(0)}
                        </div>
                        <div className="applied-info">
                          <h3>{a.job.title}</h3>
                          <p className="muted">
                            {a.job.company} • {a.job.location} • {a.job.type}
                          </p>
                          <p className="applied-date">
                            Applied{' '}
                            {new Date(a.appliedAt).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="applied-meta">
                        <span className="badge badge-pending">{a.status}</span>
                        <div className="applied-actions">
                          <button
                            className="btn-secondary"
                            onClick={() => setSelectedJob(a.job)}
                          >
                            View job
                          </button>
                          <button
                            className="btn-ghost danger"
                            onClick={() => withdrawJob(a.jobId)}
                          >
                            Withdraw
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          saved={savedIds.has(selectedJob.id)}
          applied={appliedIds.has(selectedJob.id)}
          onClose={() => setSelectedJob(null)}
          onSave={toggleSave}
          onApply={applyJob}
        />
      )}

      {toast && (
        <div key={toast.key} className={`toast toast-${toast.type}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
};