
import { useState } from 'react'
import './ApplicationForm.css'

function ApplicationForm({ onClose, onSubmit, initialData, isEditing = false }) {
  const [formData, setFormData] = useState(() => ({
    companyName: initialData?.companyName || '',
    jobTitle: initialData?.jobTitle || '',
    category: initialData?.category || 'Other',
    location: initialData?.location || '',
    workMode: initialData?.workMode || 'Remote',
    applicationDate: initialData?.applicationDate
      ? initialData.applicationDate.split('T')[0]
      : new Date().toISOString().split('T')[0],
    applicationLink: initialData?.applicationLink || '',
    status: initialData?.status || (() => {
    try {
        const savedSettings = JSON.parse(
        localStorage.getItem('interntrack-settings')
        )
        return savedSettings?.defaultStatus || 'Applied'
    } catch {
        return 'Applied'
    }
    })(),    
    notes: initialData?.notes || '',
    interviewDate: initialData?.interviewDate
      ? initialData.interviewDate.split('T')[0]
      : '',
    followUpDate: initialData?.followUpDate
      ? initialData.followUpDate.split('T')[0]
      : ''
  }))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')

    try {
      await onSubmit(formData)
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal-overlay">
      <div className="application-modal">

        <div className="modal-header">
          <div>
            <h2>{isEditing ? 'Edit Application' : 'Add Application'}</h2>
            <p>Keep track of your internship journey.</p>
          </div>

          <button type="button" className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">
            <label>
              Company Name *
              <input
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. BMW"
                required
              />
            </label>

            <label>
              Job Title *
              <input
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="e.g. AI/ML Intern"
                required
              />
            </label>

            <label>
              Category
              <select name="category" value={formData.category} onChange={handleChange}>
                <option>Other</option>
                <option>Artificial Intelligence</option>
                <option>Software Development</option>
                <option>Data Science</option>
                <option>Marketing</option>
                <option>Design</option>
              </select>
            </label>

            <label>
              Location
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Mumbai"
              />
            </label>

            <label>
              Work Mode
              <select name="workMode" value={formData.workMode} onChange={handleChange}>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
              </select>
            </label>

            <label>
              Application Date
              <input
                type="date"
                name="applicationDate"
                value={formData.applicationDate}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Status
              <select name="status" value={formData.status} onChange={handleChange}>
                <option>Applied</option>
                <option>Under Review</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
                <option>Withdrawn</option>
              </select>
            </label>

            <label>
              Application Link
              <input
                type="url"
                name="applicationLink"
                value={formData.applicationLink}
                onChange={handleChange}
                placeholder="https://..."
              />
            </label>

            <label>
              Interview Date
              <input
                type="date"
                name="interviewDate"
                value={formData.interviewDate}
                onChange={handleChange}
              />
            </label>

            <label>
              Follow-up Date
              <input
                type="date"
                name="followUpDate"
                value={formData.followUpDate}
                onChange={handleChange}
              />
            </label>
          </div>

          <label className="notes-field">
            Notes
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add notes about this application..."
              rows="4"
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="save-button" disabled={saving}>
              {saving ? 'Saving...' : isEditing ? 'Update Application' : 'Save Application'}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default ApplicationForm
