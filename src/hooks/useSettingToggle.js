import { useState } from 'react';


const useSettingToggle = (initialState, showToast) => {
  const [settings, setSettings] = useState(initialState);

  const handleToggle = (key, label) => {
    const newValue = !settings[key];
    setSettings(prev => ({ ...prev, [key]: newValue }));
    showToast(`${label} ${newValue ? 'enabled' : 'disabled'}`);
  };

  return [settings, handleToggle];
};

export default useSettingToggle;
