import React from 'react';
import useSettingToggle from '@/hooks/useSettingToggle';
import SettingToggle from '../SettingToggle/SettingToggle';
import './MessagingSafety.css';

const MessagingSafety = ({ showToast }) => {
  const [settings, handleToggle] = useSettingToggle(
    {
      blockedWord: true,
      linkScanning: true,
      rateLimiting: true,
    },
    showToast
  );

  return (
    <div className="settings-section">
      <SettingToggle
        label="Blocked word filter"
        description="Auto-flag messages containing banned terms"
        checked={settings.blockedWord}
        onChange={() => handleToggle('blockedWord', 'Blocked word filter')}
      />
      <SettingToggle
        label="Link scanning"
        description="Scan shared links for known scam domains"
        checked={settings.linkScanning}
        onChange={() => handleToggle('linkScanning', 'Link scanning')}
      />
      <SettingToggle
        label="Rate limiting"
        description="Limit messages per minute for new accounts"
        checked={settings.rateLimiting}
        onChange={() => handleToggle('rateLimiting', 'Rate limiting')}
      />
    </div>
  );
};

export default MessagingSafety;
