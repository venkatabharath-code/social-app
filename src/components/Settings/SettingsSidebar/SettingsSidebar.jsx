import React from 'react';
import './SettingsSidebar.css';

const SettingsSidebar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    'General',
    'Moderation Policies',
    'Verification Rules',
    'Messaging Safety',
    'Notifications',
    'Admin Security'
  ];

  return (
    <div className="settings-sidebar">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`settings-tab ${activeTab === tab ? 'active' : ''}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default SettingsSidebar;
