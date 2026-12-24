
import { useEffect, useState } from 'react'

function Settings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('interntrack-settings')

    return saved
      ? JSON.parse(saved)
      : {
          theme: 'dark',
          defaultStatus: 'Applied',
          preferredWorkMode: 'Any',
          interviewReminders: true,
          followUpReminders: true
        }
  })

  const [saved, setSaved] = useState(false)

  // Apply the selected theme
  useEffect(() => {
    document.documentElement.classList.toggle(
      'light-theme',
      settings.theme === 'light'
    )
  }, [settings.theme])

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target

    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    setSaved(false)
  }

  const handleSave = (e) => {
    e.preventDefault()

    localStorage.setItem(
      'interntrack-settings',
      JSON.stringify(settings)
    )

    setSaved(true)
  }

  return (
    <section className="applications-section">
      <h2>Settings</h2>
      <p>Manage your application preferences.</p>

      <form onSubmit={handleSave}>

        <div className="settings-item">
          <div>
            <strong>Appearance</strong>
            <p>Choose your preferred application theme.</p>
          </div>

          <select
            name="theme"
            value={settings.theme}
            onChange={handleChange}
          >
            <option value="dark">Dark Mode</option>
            <option value="light">Light Mode</option>
          </select>
        </div>

        <div className="settings-item">
          <div>
            <strong>Default Application Status</strong>
            <p>Status automatically selected for new applications.</p>
          </div>

          <select
            name="defaultStatus"
            value={settings.defaultStatus}
            onChange={handleChange}
          >
            <option value="Applied">Applied</option>
            <option value="Under Review">Under Review</option>
            <option value="Interview">Interview</option>
          </select>
        </div>

        <div className="settings-item">
          <div>
            <strong>Preferred Work Mode</strong>
            <p>Your preferred working arrangement.</p>
          </div>

          <select
            name="preferredWorkMode"
            value={settings.preferredWorkMode}
            onChange={handleChange}
          >
            <option value="Any">Any</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>

        <div className="settings-item">
          <div>
            <strong>Interview Reminders</strong>
            <p>Enable your interview reminder preference.</p>
          </div>

          <input
            type="checkbox"
            name="interviewReminders"
            checked={settings.interviewReminders}
            onChange={handleChange}
          />
        </div>

        <div className="settings-item">
          <div>
            <strong>Follow-up Reminders</strong>
            <p>Enable your application follow-up reminder preference.</p>
          </div>

          <input
            type="checkbox"
            name="followUpReminders"
            checked={settings.followUpReminders}
            onChange={handleChange}
          />
        </div>

        <div className="profile-actions">
          {saved && (
            <p className="form-success">
              Settings saved successfully!
            </p>
          )}

          <button type="submit">Save Settings</button>
        </div>

      </form>
    </section>
  )
}

export default Settings
