import React, { useState, useMemo } from 'react';
import SettingsSidebar from '../SettingsSidebar/SettingsSidebar';
import SettingsHeader from '../SettingsHeader/SettingsHeader';
import GeneralSettings from '../GeneralSettings/GeneralSettings';
import ModerationPolicies from '../ModerationPolicies/ModerationPolicies';
import VerificationRules from '../VerificationRules/VerificationRules';
import MessagingSafety from '../MessagingSafety/MessagingSafety';
import NotificationSettings from '../NotificationSettings/NotificationSettings';
import AdminSecurity from '../AdminSecurity/AdminSecurity';
import { Check } from 'lucide-react';
import './Settings.css';
const Settings = () => {
  const [activeTab, setActiveTab] = useState('General');
  const [toast, setToast] = useState({ show: false, message: '' });
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3000);
  };
  const tabComponents = useMemo(() => ({
    'General': GeneralSettings,
    'Moderation Policies': ModerationPolicies,
    'Verification Rules': VerificationRules,
    'Messaging Safety': MessagingSafety,
    'Notifications': NotificationSettings,
    'Admin Security': AdminSecurity
  }), []);
  const ActiveComponent = tabComponents[activeTab] || GeneralSettings;
  return (
    <div className="settings-container">
      <SettingsHeader />
      <div className="settings-layout">
        <div className="settings-sidebar-wrapper">
          <SettingsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
        <div className="settings-content-wrapper">
          <ActiveComponent showToast={showToast} />
        </div>
      </div>

      <div className={`settings-toast ${toast.show ? 'show' : ''}`}>
        <div className="settings-toast-icon">
          <Check size={16} strokeWidth={3} />
        </div>
        {toast.message}
      </div>
    </div>
  );
};
export default Settings;
