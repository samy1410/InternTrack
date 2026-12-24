
function Settings() {
  return (
    <section className="applications-section">
      <h2>Settings</h2>
      <p>Manage your application preferences.</p>

      <div className="settings-item">
        <div>
          <strong>Appearance</strong>
          <p>InternTrack currently uses dark mode.</p>
        </div>
        <span>Dark</span>
      </div>

      <div className="settings-item">
        <div>
          <strong>Notifications</strong>
          <p>Reminder preferences for follow-ups and interviews.</p>
        </div>
        <span>Coming soon</span>
      </div>

      <div className="settings-item">
        <div>
          <strong>Account</strong>
          <p>Personal account management.</p>
        </div>
        <span>Coming soon</span>
      </div>
    </section>
  )
}

export default Settings
