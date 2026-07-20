import React from 'react';
import useSettingToggle from '@/hooks/useSettingToggle';
import SettingToggle from '../SettingToggle/SettingToggle';
import { settingsData } from '@/data/settingsData';
import './AdminSecurity.css';

const AdminSecurity = ({ showToast }) => {
  const [settings, handleToggle] = useSettingToggle(
    {
      enforce2FA: settingsData.security.enforce2FA,
      sessionTimeout: settingsData.security.sessionTimeout,
      ipAllowlist: settingsData.security.ipAllowlist,
    },
    showToast
  );

  return (
    <div className="settings-section">
      <SettingToggle
        label="Enforce 2FA for admins"
        description="Require two-factor authentication for all admin roles"
        checked={settings.enforce2FA}
        onChange={() => handleToggle('enforce2FA', 'Enforce 2FA for admins')}
      />
      <SettingToggle
        label="Session timeout (30 min)"
        description="Auto-logout inactive admin sessions"
        checked={settings.sessionTimeout}
        onChange={() => handleToggle('sessionTimeout', 'Session timeout (30 min)')}
      />
      <SettingToggle
        label="IP allowlist"
        description="Restrict admin login to approved IP ranges"
        checked={settings.ipAllowlist}
        onChange={() => handleToggle('ipAllowlist', 'IP allowlist')}
      />
    </div>
  );
};

export default AdminSecurity;
