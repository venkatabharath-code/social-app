import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import ReportsHeader from '../ReportsHeader/ReportsHeader';
import ReportFilters from '../ReportFilters/ReportFilters';
import ReportsTable from '../ReportsTable/ReportsTable';

import './Reports.css';

const Reports = () => {
  const [typeFilter, setTypeFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [toast, setToast] = useState({ show: false, message: '' });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3000);
  };

  return (
    <div className="reports-container">
      <ReportsHeader />

      <div className="reports-body">
        <ReportFilters
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          severityFilter={severityFilter}
          setSeverityFilter={setSeverityFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        <div className="reports-table-section">
          <ReportsTable
            typeFilter={typeFilter}
            severityFilter={severityFilter}
            statusFilter={statusFilter}
            showToast={showToast}
          />
        </div>
      </div>


      <div className={`reports-toast ${toast.show ? 'show' : ''}`}>
        <div className="reports-toast-icon">
          <CheckCircle size={18} strokeWidth={2} />
        </div>
        {toast.message}
      </div>
    </div>
  );
};

export default Reports;
