
import { useEffect, useState } from 'react'
import './App.css'
import ApplicationForm from './components/ApplicationForm'
import Applications from './pages/Applications'
import Interviews from './pages/Interviews'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

function App() {
  const [stats, setStats] = useState({
    total: 0,
    applied: 0,
    underReview: 0,
    interviews: 0,
    offers: 0,
    rejected: 0
  })

  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [editingApplication, setEditingApplication] = useState(null)
  const [applications, setApplications] = useState([])
  const [applicationsLoading, setApplicationsLoading] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [activePage, setActivePage] = useState('Dashboard')

  // Fetch applications and dashboard statistics
  const refreshDashboardData = async () => {
    const [applicationsResponse, statsResponse] = await Promise.all([
      fetch('http://localhost:5001/api/applications'),
      fetch('http://localhost:5001/api/applications/stats')
    ])

    if (!applicationsResponse.ok || !statsResponse.ok) {
      throw new Error('Could not refresh dashboard data')
    }

    const applicationsResult = await applicationsResponse.json()
    const statsResult = await statsResponse.json()

    setApplications(applicationsResult.data || [])
    setStats(statsResult.data)
  }

  // Load dashboard data when the app starts
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        await refreshDashboardData()
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
        setApplicationsLoading(false)
      }
    }

    loadDashboard()
  }, [])

  // Add a new application
  const handleAddApplication = async (formData) => {
    const response = await fetch(
      'http://localhost:5001/api/applications',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || 'Could not save application')
    }

    await refreshDashboardData()
    setShowApplicationForm(false)
  }

  // Update an existing application
  const handleUpdateApplication = async (formData) => {
    const response = await fetch(
      `http://localhost:5001/api/applications/${editingApplication._id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }
    )

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || 'Could not update application')
    }

    await refreshDashboardData()

    setEditingApplication(null)
    setShowApplicationForm(false)
  }

  // Delete an application
  const handleDeleteApplication = async (id) => {
    if (deleting) return

    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmed) return

    setDeleting(true)
    setError('')

    try {
      const response = await fetch(
        `http://localhost:5001/api/applications/${id}`,
        {
          method: 'DELETE'
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete application')
      }

      await refreshDashboardData()
    } catch (error) {
      console.error('Delete error:', error)
      window.alert(error.message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="app-container">

      <aside className="sidebar">
        <h2>InternTrack.</h2>

        <nav>
          <p className="nav-section-title">WORKSPACE</p>

          <button
            className={activePage === 'Dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Dashboard')}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={activePage === 'Applications' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Applications')}
          >
            <span>▣</span> Applications
          </button>

          <button
            className={activePage === 'Interviews' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Interviews')}
          >
            <span>▤</span> Interviews
          </button>

          <p className="nav-section-title personal-title">PERSONAL</p>

          <button
            className={activePage === 'Profile' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Profile')}
          >
            <span>♙</span> Profile
          </button>

          <button
            className={activePage === 'Settings' ? 'nav-item active' : 'nav-item'}
            onClick={() => setActivePage('Settings')}
          >
            <span>⚙</span> Settings
          </button>
        </nav>

          <button
            className="sidebar-profile"
            type="button"
            onClick={() => setActivePage('Profile')}
            aria-label="Open your profile"
          >
            <div className="profile-avatar">S</div>
            <div>
              <strong>Your Profile</strong>
              <p>Student account</p>
            </div>
            <span className="profile-arrow">→</span>
          </button>      
        </aside>

      <main className="main-content">

        {activePage === 'Dashboard' && (
          <>
            <header className="dashboard-header">
              <div>
                <h1>Good morning!</h1>
                <p>Here's your internship search overview.</p>
              </div>

              <button
                onClick={() => {
                  setEditingApplication(null)
                  setShowApplicationForm(true)
                }}
              >
                Add Application +
              </button>
            </header>

            {error && <p>{error}</p>}

            <section className="stats-container">
              <div className="stat-card">
                <p>Total Applications</p>
                <h2>{loading ? '...' : stats.total}</h2>
              </div>

              <div className="stat-card">
                <p>In Progress</p>
                <h2>
                  {loading ? '...' : stats.applied + stats.underReview}
                </h2>
              </div>

              <div className="stat-card">
                <p>Interviews</p>
                <h2>{loading ? '...' : stats.interviews}</h2>
              </div>

              <div className="stat-card">
                <p>Offers</p>
                <h2>{loading ? '...' : stats.offers}</h2>
              </div>
            </section>

            <section className="applications-section">
              <div className="section-heading">
                <h2>Recent Applications</h2>
                <span>{applications.length} applications</span>
              </div>

              {applicationsLoading ? (
                <p>Loading applications...</p>
              ) : applications.length === 0 ? (
                <p className="empty-state">
                  No applications yet. Add your first internship application!
                </p>
              ) : (
                <div className="table-container">
                  <table className="applications-table">
                    <thead>
                      <tr>
                        <th>Company</th>
                        <th>Position</th>
                        <th>Applied on</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {applications.map((application) => (
                        <tr key={application._id}>
                          <td>{application.companyName}</td>
                          <td>{application.jobTitle}</td>

                          <td>
                            {new Date(
                              application.applicationDate
                            ).toLocaleDateString()}
                          </td>

                          <td>
                            <span className={`status-badge ${application.status.toLowerCase().replaceAll(' ', '-')}`}>
                              {application.status}
                            </span>
                          </td>

                          <td>
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button
                                className="profile-edit-button"
                                onClick={() => {
                                  setEditingApplication(application)
                                  setShowApplicationForm(true)
                                }}
                              >
                                Edit
                              </button>

                              <button
                                className="delete-application-button"
                                onClick={() => handleDeleteApplication(application._id)}
                                disabled={deleting}
                                style={{
                                  background: '#e94a4a',
                                  color: 'white',
                                  border: 'none',
                                  padding: '8px 14px',
                                  borderRadius: '9px',
                                  fontSize: '13px',
                                  cursor: deleting ? 'not-allowed' : 'pointer'
                                }}
                              >
                                {deleting ? 'Deleting...' : 'Delete'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        {activePage === 'Applications' && <Applications />}
        {activePage === 'Profile' && <Profile />}
        {activePage === 'Settings' && <Settings />}
        {activePage === 'Interviews' && <Interviews />}

      </main>

      {showApplicationForm && (
        <ApplicationForm
          onClose={() => {
            setShowApplicationForm(false)
            setEditingApplication(null)
          }}
          onSubmit={
            editingApplication
              ? handleUpdateApplication
              : handleAddApplication
          }
          initialData={editingApplication}
          isEditing={Boolean(editingApplication)}
        />
      )}

    </div>
  )
}

export default App
