import React from 'react';
import { Search, Bell, CircleHelp } from 'lucide-react';
import './SettingsHeader.css';
const SettingsHeader = () => {
  return (
    <div className="topbar">
      <div className="page-title">Settings</div>
      <div className="topbar-actions">
        <div className="search-box">
          <Search size={16} />
          <input type="text" placeholder="Search users, posts, reports..." />
        </div>
        <button className="icon-btn">
          <Bell size={18} />
        </button>
        <button className="icon-btn">
          <CircleHelp size={18} />
        </button>
      </div>
    </div>
  );
};
export default SettingsHeader;
