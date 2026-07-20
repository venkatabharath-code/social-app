import React from 'react';
import './ReportFilters.css';

const ReportFilters = ({
  typeFilter,
  setTypeFilter,
  severityFilter,
  setSeverityFilter,
  statusFilter,
  setStatusFilter,
}) => {
  return (
    <div className="report-filters">
      <select
        className="filter-select"
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        aria-label="Filter by type"
      >
        <option value="All">All types</option>
        <option value="Post">Post</option>
        <option value="Comment">Comment</option>
        <option value="Message">Message</option>
        <option value="Profile">Profile</option>
      </select>

      <select
        className="filter-select"
        value={severityFilter}
        onChange={(e) => setSeverityFilter(e.target.value)}
        aria-label="Filter by severity"
      >
        <option value="All">All severities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select
        className="filter-select"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        aria-label="Filter by status"
      >
        <option value="All">All statuses</option>
        <option value="Pending">Pending</option>
        <option value="Resolved">Resolved</option>
        <option value="Escalated">Escalated</option>
      </select>
    </div>
  );
};

export default ReportFilters;
