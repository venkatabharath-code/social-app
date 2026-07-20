import React from 'react';
import useSettingToggle from '@/hooks/useSettingToggle';
import SettingToggle from '../SettingToggle/SettingToggle';
import './GeneralSettings.css';

const GeneralSettings = ({ showToast }) => {
  const [settings, handleToggle] = useSettingToggle(
    {
      maintenanceMode: false,
      newSignups: true,
      publicApiAccess: true,
    },
    showToast
  );

  return (
    <div className="settings-section">
      <SettingToggle
        label="Maintenance mode"
        description="Temporarily disable app access for users"
        checked={settings.maintenanceMode}
        onChange={() => handleToggle('maintenanceMode', 'Maintenance mode')}
      />
      <SettingToggle
        label="New signups"
        description="Allow new user registrations"
        checked={settings.newSignups}
        onChange={() => handleToggle('newSignups', 'New signups')}
      />
      <SettingToggle
        label="Public API access"
        description="Allow third-party API access"
        checked={settings.publicApiAccess}
        onChange={() => handleToggle('publicApiAccess', 'Public API access')}
      />
    </div>
  );
};

export default GeneralSettings;
