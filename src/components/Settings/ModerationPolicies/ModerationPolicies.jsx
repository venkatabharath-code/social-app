import React from 'react';
import useSettingToggle from '@/hooks/useSettingToggle';
import SettingToggle from '../SettingToggle/SettingToggle';
import './ModerationPolicies.css';

const ModerationPolicies = ({ showToast }) => {
  const [settings, handleToggle] = useSettingToggle(
    {
      autoHide: true,
      escalateRepeat: true,
      aiPreScreening: true,
    },
    showToast
  );

  return (
    <div className="settings-section">
      <SettingToggle
        label="Auto-hide high confidence flags"
        description="Automatically hide content above 90% confidence"
        checked={settings.autoHide}
        onChange={() => handleToggle('autoHide', 'Auto-hide high confidence flags')}
      />
      <SettingToggle
        label="Escalate repeat offenders"
        description="Auto-escalate to senior reviewer after 3 strikes"
        checked={settings.escalateRepeat}
        onChange={() => handleToggle('escalateRepeat', 'Escalate repeat offenders')}
      />
      <SettingToggle
        label="AI pre-screening"
        description="Run automated content classification before human review"
        checked={settings.aiPreScreening}
        onChange={() => handleToggle('aiPreScreening', 'AI pre-screening')}
      />
    </div>
  );
};

export default ModerationPolicies;
