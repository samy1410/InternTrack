import { useEffect, useState } from 'react'

function Applications() {
  const [applications, setApplications] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch('http://localhost:5001/api/applications')
        const result = await response.json()
        setApplications(result.data || [])
      } catch (error) {
        console.error('Could not load applications:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.companyName.toLowerCase().includes(search.toLowerCase()) ||
      application.jobTitle.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      status === 'All' || application.status === status

    return matchesSearch && matchesStatus
  })

  const handleDeleteApplication = async (id) => {
    if (deleting) return
    setDeleting(true)

    const confirmed = confirm(
      'Are you sure you want to delete this application?'
    )
    if (!confirmed) {
      setDeleting(false)
      return
    }

    try {
      const response = await fetch(
        `http://localhost:5001/api/applications/${id}`,
        {
          method: 'DELETE',
        }
      )

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to delete application')
      }

      // Refresh the application list by refetching
      const refreshed = async () => {
        try {
          const res = await fetch('http://localhost:5001/api/applications')
          const result = await res.json()
          setApplications(result.data || [])
        } catch (err) {
          console.error('Could not refresh applications:', err)
        }
      }
      await refreshed()

      // Optionally refresh dashboard stats by calling the stats endpoint
      // We'll let the dashboard refetch on its own; if needed, the user can navigate there.

      // Success feedback (can be enhanced with a toast later)
      // For now, just log or optionally clear the state
      // setDeleting(false) is done in finally
    } catch (error) {
      console.error('Delete error:', error)
      // Error feedback could be stored in state; for now we log
    } finally {
      setDeleting(false)
    }
  }

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch('http://localhost:5001/api/applications')
        const result = await response.json()
        setApplications(result.data || [])
      } catch (error) {
        console.error('Could not load applications:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [deleting]) // re-fetch if deleting state changes (optional)

  return (
    <section className="applications-section">
      <div className="section-heading">
        <div>
          <h2>All Applications</h2>
          <p>Manage and track all your internship applications.</p>
        </div>
        <span>{filteredApplications.length} applications</span>
      </div>

      <div className="application-filters">
        <input
          type="text"
          placeholder="Search company or job title..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option>All</option>
          <option>Applied</option>
          <option>Under Review</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
          <option>Withdrawn</option>
        </select>
      </div>

      {loading ? (
        <p>Loading applications...</p>
      ) : filteredApplications.length === 0 ? (
        <p className="empty-state">No matching applications found.</p>
      ) : (
        <div className="table-container">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Location</th>
                <th>Applied on</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map((application) => (
                <tr key={application._id}>
                  <td>{application.companyName}</td>
                  <td>{application.jobTitle}</td>
                  <td>{application.location || '—'}</td>
                  <td>{new Date(application.applicationDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${application.status.toLowerCase().replaceAll(' ', '-')}`}>
                      {application.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {/* Edit button - kept for continuity */}
                      <button
                        className="profile-edit-button"
                        onClick={() => {
                          // Edit handling can be added later; for now no-op
                        }}
                      >
                        Edit
                      </button>

                      {/* Delete button */}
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
                          cursor: deleting ? 'not-allowed' : 'pointer',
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
  )
}

export default Applications