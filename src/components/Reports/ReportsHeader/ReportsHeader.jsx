import React from 'react';
import { Search, Bell, CircleHelp } from 'lucide-react';
import './ReportsHeader.css';

const ReportsHeader = () => {
  return (
    <div className="topbar">
      <div className="page-title">Reports Inbox</div>
      <div className="topbar-actions">
        <div className="search-box">
          <Search size={16} />
          <input type="text" placeholder="Search users, posts, reports..." />
        </div>
        <button className="icon-btn" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <button className="icon-btn" aria-label="Help">
          <CircleHelp size={18} />
        </button>
      </div>
    </div>
  );
};

export default ReportsHeader;
