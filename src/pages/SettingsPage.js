import { useAuth } from '../context/AuthContext';

function SettingsPage() {
  const { currentUser, updateProfile, theme, setTheme } = useAuth();

  const toggleNotification = (key) => {
    updateProfile({
      notifications: {
        ...currentUser.notifications,
        [key]: !currentUser.notifications[key]
      }
    });
  };

  return (
    <div className="page-section">
      <div className="section-header">
        <div>
          <p className="eyebrow">Configuration</p>
          <h2>Settings</h2>
        </div>
      </div>

      <div className="settings-grid">
        <div className="panel-card">
          <h3>Profile settings</h3>
          <div className="setting-item">
            <span>Display name</span>
            <strong>{currentUser?.name}</strong>
          </div>
          <div className="setting-item">
            <span>Email</span>
            <strong>{currentUser?.email}</strong>
          </div>
        </div>

        <div className="panel-card">
          <h3>Notifications</h3>
          {Object.entries(currentUser?.notifications || {}).map(([key, value]) => (
            <label key={key} className="toggle-row">
              <span>{key}</span>
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggleNotification(key)}
              />
            </label>
          ))}
          {!currentUser?.notifications && <div className="empty-state">No notification settings yet.</div>}
        </div>

        <div className="panel-card">
          <h3>Appearance</h3>
          <label className="toggle-row">
            <span>Dark mode</span>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            />
          </label>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
