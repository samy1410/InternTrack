
import { useEffect, useState } from 'react'

function Applications() {
  const [applications, setApplications] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [loading, setLoading] = useState(true)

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
