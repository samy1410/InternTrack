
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
  const [activePage, setActivePage] = useState('Dashboard')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch statistics when the dashboard loads
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(
          'http://localhost:5001/api/applications/stats'
        )

        if (!response.ok) {
          throw new Error('Could not fetch dashboard statistics')
        }

        const result = await response.json()

        setStats(result.data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }


    fetchStats()

      const fetchApplications = async () => {
    try {
      const response = await fetch(
        'http://localhost:5001/api/applications'
      )

      if (!response.ok) {
        throw new Error('Could not fetch applications')
      }

      const result = await response.json()

      setApplications(result.data)
    } catch (error) {
      console.error(error.message)
    } finally {
      setApplicationsLoading(false)
    }
  }

  fetchApplications()

  }, [])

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

  // Refresh the dashboard data after saving
  const applicationsResponse = await fetch(
    'http://localhost:5001/api/applications'
  )
  const applicationsResult = await applicationsResponse.json()

  setApplications(applicationsResult.data)

  const statsResponse = await fetch(
    'http://localhost:5001/api/applications/stats'
  )
  const statsResult = await statsResponse.json()

  setStats(statsResult.data)

  setShowApplicationForm(false)
}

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

  const applicationsResponse = await fetch(
    'http://localhost:5001/api/applications'
  )
  const applicationsResult = await applicationsResponse.json()
  setApplications(applicationsResult.data)

  const statsResponse = await fetch(
    'http://localhost:5001/api/applications/stats'
  )
  const statsResult = await statsResponse.json()
  setStats(statsResult.data)

  setEditingApplication(null)
  setShowApplicationForm(false)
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

      <div className="sidebar-profile">
        <div className="profile-avatar">S</div>
        <div>
          <strong>Your Profile</strong>
          <p>Student account</p>
        </div>
      </div>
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
                          <button
                            onClick={() => {
                              setEditingApplication(application)
                              setShowApplicationForm(true)
                            }}
                          >
                            Edit
                          </button>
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
          onSubmit={editingApplication ? handleUpdateApplication : handleAddApplication}
          initialData={editingApplication}
          isEditing={Boolean(editingApplication)}
        />
      )}    
    </div>
  )
}

export default App
