import React from 'react';
import { EXPERIENCE_LEVELS, JOB_TYPES, LOCATIONS } from './mock_jobs';
import './sidebar.component.css';

export const Sidebar = ({ filters, setFilters, onClear, onClose }) => {
  const update = (key, value) =>
    setFilters(prev => ({ ...prev, [key]: value }));

  return (
    <div className="filter-panel">
      <div className="filter-head">
        <h3>Filters</h3>
        <div className="filter-head-actions">
          <button className="link-btn" onClick={onClear}>
            Clear
          </button>
          <button className="only-mobile link-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-location">Location</label>
        <select
          id="filter-location"
          value={filters.location}
          onChange={e => update('location', e.target.value)}
        >
          <option value="">All locations</option>
          {LOCATIONS.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Job type</label>
        <div className="radio-list">
          <label className="radio-row">
            <input
              type="radio"
              name="type"
              checked={filters.type === ''}
              onChange={() => update('type', '')}
            />
            <span>All types</span>
          </label>
          {JOB_TYPES.map(t => (
            <label key={t} className="radio-row">
              <input
                type="radio"
                name="type"
                checked={filters.type === t}
                onChange={() => update('type', t)}
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-experience">Experience level</label>
        <select
          id="filter-experience"
          value={filters.experience}
          onChange={e => update('experience', e.target.value)}
        >
          <option value="">Any experience</option>
          {EXPERIENCE_LEVELS.map(exp => (
            <option key={exp} value={exp}>{exp}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-salary">
          Minimum salary
          <span className="salary-value">
            {filters.minSalary
              ? `$${Number(filters.minSalary).toLocaleString()}`
              : 'Any'}
          </span>
        </label>
        <input
          id="filter-salary"
          type="range"
          min="0"
          max="150000"
          step="5000"
          value={filters.minSalary || 0}
          onChange={e => update('minSalary', e.target.value === '0' ? '' : e.target.value)}
        />
        <div className="range-labels">
          <span>$0</span>
          <span>$150k+</span>
        </div>
      </div>

      <div className="filter-tip">
        💡 Tip: Combine filters to narrow results.
      </div>
    </div>
  );
};