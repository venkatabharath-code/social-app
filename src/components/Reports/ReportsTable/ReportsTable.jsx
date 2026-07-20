import React from 'react';
import { UserPlus, CheckCircle, ArrowUpCircle } from 'lucide-react';
import { reportsData } from '@/data/reportsData';
import './ReportsTable.css';


const pillClasses = {
  type: {
    Post: 'type-post',
    Comment: 'type-comment',
    Message: 'type-message',
    Profile: 'type-profile',
  },
  severity: {
    High: 'severity-high',
    Medium: 'severity-medium',
    Low: 'severity-low',
  },
  status: {
    Pending: 'status-pending',
    Resolved: 'status-resolved',
    Escalated: 'status-escalated',
  },
};

const ReportsTable = ({ typeFilter, severityFilter, statusFilter, showToast }) => {
  const filteredData = reportsData.filter((row) => {
    const matchesType = typeFilter === 'All' || row.type === typeFilter;
    const matchesSeverity = severityFilter === 'All' || row.severity === severityFilter;
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    return matchesType && matchesSeverity && matchesStatus;
  });

  return (
    <div className="reports-table-wrapper">
      <table className="reports-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>TYPE</th>
            <th>REASON</th>
            <th>REPORTER</th>
            <th>TARGET</th>
            <th>SEVERITY</th>
            <th>STATUS</th>
            <th>DATE</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((row) => (
              <tr key={row.id}>
                <td className="report-id">{row.id}</td>
                <td>
                  <span className={`pill ${pillClasses.type[row.type]}`}>
                    {row.type}
                  </span>
                </td>
                <td className="report-reason">{row.reason}</td>
                <td className="report-user">{row.reporter}</td>
                <td className="report-user">{row.target}</td>
                <td>
                  <span className={`pill ${pillClasses.severity[row.severity]}`}>
                    {row.severity}
                  </span>
                </td>
                <td>
                  <span className={`pill ${pillClasses.status[row.status]}`}>
                    {row.status}
                  </span>
                </td>
                <td className="report-date">{row.date}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="action-btn"
                      title="Assign to me"
                      aria-label="Assign report to me"
                      onClick={() => showToast(`Assigned ${row.id} to you`)}
                    >
                      <UserPlus size={17} strokeWidth={1.5} />
                    </button>
                    <button
                      className="action-btn"
                      title="Mark as resolved"
                      aria-label="Mark as resolved"
                      onClick={() => showToast(`${row.id} marked as resolved`)}
                    >
                      <CheckCircle size={17} strokeWidth={1.5} />
                    </button>
                    <button
                      className="action-btn"
                      title="Escalate report"
                      aria-label="Escalate report"
                      onClick={() => showToast(`${row.id} escalated successfully`)}
                    >
                      <ArrowUpCircle size={17} strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={9} className="no-results">
                No reports match the selected filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsTable;
