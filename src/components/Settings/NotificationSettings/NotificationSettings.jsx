import React from 'react';
import useSettingToggle from '@/hooks/useSettingToggle';
import SettingToggle from '../SettingToggle/SettingToggle';
import './NotificationSettings.css';

const NotificationSettings = ({ showToast }) => {
  const [settings, handleToggle] = useSettingToggle(
    {
      criticalAlert: true,
      dailyDigest: true,
    },
    showToast
  );

  return (
    <div className="settings-section">
      <SettingToggle
        label="Critical alert emails"
        description="Notify admins of high-severity reports instantly"
        checked={settings.criticalAlert}
        onChange={() => handleToggle('criticalAlert', 'Critical alert emails')}
      />
      <SettingToggle
        label="Daily digest"
        description="Send daily summary of moderation activity"
        checked={settings.dailyDigest}
        onChange={() => handleToggle('dailyDigest', 'Daily digest')}
      />
    </div>
  );
};

export default NotificationSettings;
