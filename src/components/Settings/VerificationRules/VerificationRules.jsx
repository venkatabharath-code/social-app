import React from 'react';
import useSettingToggle from '@/hooks/useSettingToggle';
import SettingToggle from '../SettingToggle/SettingToggle';
import './VerificationRules.css';

const VerificationRules = ({ showToast }) => {
  const [settings, handleToggle] = useSettingToggle(
    {
      requireSelfie: true,
      autoExpire: false,
      restrictUnverified: true,
    },
    showToast
  );

  return (
    <div className="settings-section">
      <SettingToggle
        label="Require selfie match"
        description="Compare live selfie against document photo"
        checked={settings.requireSelfie}
        onChange={() => handleToggle('requireSelfie', 'Require selfie match')}
      />
      <SettingToggle
        label="Auto-expire verification"
        description="Require re-verification every 2 years"
        checked={settings.autoExpire}
        onChange={() => handleToggle('autoExpire', 'Auto-expire verification')}
      />
      <SettingToggle
        label="Restrict unverified DMs"
        description="Limit messaging features for unverified accounts"
        checked={settings.restrictUnverified}
        onChange={() => handleToggle('restrictUnverified', 'Restrict unverified DMs')}
      />
    </div>
  );
};

export default VerificationRules;
