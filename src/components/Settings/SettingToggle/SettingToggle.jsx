import React from 'react';


const SettingToggle = ({ label, description, checked, onChange }) => {
  return (
    <div className="setting-item">
      <div>
        <div className="setting-label">{label}</div>
        <div className="setting-description">{description}</div>
      </div>
      <label className="custom-toggle">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
        />
        <span className="toggle-slider"></span>
      </label>
    </div>
  );
};

export default SettingToggle;
