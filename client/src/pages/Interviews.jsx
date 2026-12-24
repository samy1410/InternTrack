
import { useEffect, useState } from 'react'

function Interviews() {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:5001/api/applications')
      .then(response => response.json())
      .then(result => {
        const data = result.data || []
        setInterviews(
          data.filter(app => app.interviewDate || app.status === 'Interview')
        )
      })
      .catch(error => console.error(error))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="applications-section">
      <div className="section-heading">
        <div>
          <h2>Interviews</h2>
          <p>Keep track of your interview schedule.</p>
        </div>
        <span>{interviews.length} interviews</span>
      </div>

      {loading ? <p>Loading interviews...</p> :
        interviews.length === 0 ? (
          <p className="empty-state">No interviews scheduled yet.</p>
        ) : (
          <div className="table-container">
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Position</th>
                  <th>Interview Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {interviews.map(app => (
                  <tr key={app._id}>
                    <td>{app.companyName}</td>
                    <td>{app.jobTitle}</td>
                    <td>
                      {app.interviewDate
                        ? new Date(app.interviewDate).toLocaleDateString()
                        : 'Date not set'}
                    </td>
                    <td>{app.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
    </section>
  )
}

export default Interviews
