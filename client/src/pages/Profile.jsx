import { useState, useEffect } from 'react';

function Profile() {
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch profile when component mounts
  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('http://localhost:5001/api/profile');
        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.message || 'Failed to load profile');
        }
        const json = await res.json();
        setProfile(json.data);
      } catch (err) {
        setError(err.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  // Save updated profile
  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:5001/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(profile)
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to save profile');
      }
      // Optionally reload profile after save
      const reload = async () => {
        const res2 = await fetch('http://localhost:5001/api/profile');
        const json2 = await res2.json();
        setProfile(json2.data);
      };
      await reload();
      setSuccess('Profile saved successfully!');
    } catch (err) {
      setError(err.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="applications-section">
        <div className="profile-details">
          <div className="profile-avatar large">S</div>
          <h3>Student Profile</h3>
          <p>InternTrack account</p>
          <div className="profile-info">
            <p><strong>Loading profile...</strong></p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="applications-section">
        <div className="profile-details">
          <div className="profile-avatar large">S</div>
          <h3>Student Profile</h3>
          <p>InternTrack account</p>
          <div className="profile-info" style={{ color: '#e94a4a' }}>
            <p><strong>Error:</strong> {error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="applications-section">
      <div className="profile-details">
        <div className="profile-avatar large">S</div>
        <h3>Student Profile</h3>
        <p>InternTrack account</p>

        <div className="profile-form">
          <form
            onSubmit={event => {
              event.preventDefault();
              handleSave();
            }}
          >
            <div className="profile-fields">
              {/* Full Name */}
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={profile.fullName || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      fullName: e.target.value
                    }))
                  }
                  placeholder="e.g. John Doe"
                  required
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={profile.email || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      email: e.target.value
                    }))
                  }
                  placeholder="john@example.com"
                />
              </div>

              {/* Phone */}
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={profile.phone || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      phone: e.target.value
                    }))
                  }
                  placeholder="(555) 123-4567"
                />
              </div>

              {/* College */}
              <div className="form-group">
                <label htmlFor="college">College</label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  value={profile.college || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      college: e.target.value
                    }))
                  }
                  placeholder="e.g. Stanford University"
                />
              </div>

              {/* Degree */}
              <div className="form-group">
                <label htmlFor="degree">Degree</label>
                <input
                  type="text"
                  id="degree"
                  name="degree"
                  value={profile.degree || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      degree: e.target.value
                    }))
                  }
                  placeholder="e.g. BS Computer Science"
                />
              </div>

              {/* Graduation Year */}
              <div className="form-group">
                <label htmlFor="graduationYear">
                  Graduation Year
                </label>
                <input
                  type="number"
                  id="graduationYear"
                  name="graduationYear"
                  value={profile.graduationYear || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      graduationYear: e.target.value
                    }))
                  }
                  min={2000}
                  max={2030}
                  placeholder="e.g. 2027"
                />
              </div>

              {/* Target Role */}
              <div className="form-group">
                <label htmlFor="targetRole">Target Role</label>
                <input
                  type="text"
                  id="targetRole"
                  name="targetRole"
                  value={profile.targetRole || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      targetRole: e.target.value
                    }))
                  }
                  placeholder="e.g. Software Engineer"
                />
              </div>

              {/* Interests */}
              <div className="form-group">
                <label htmlFor="interests">Interests</label>
                <input
                  type="text"
                  id="interests"
                  name="interests"
                  value={profile.interests || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      interests: e.target.value
                    }))
                  }
                  placeholder="e.g. AI/ML, Web Development"
                />
              </div>

              {/* Technical Skills */}
              <div className="form-group">
                <label htmlFor="skills">Technical Skills</label>
                <input
                  type="text"
                  id="skills"
                  name="skills"
                  value={profile.skills || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      skills: e.target.value
                    }))
                  }
                  placeholder="e.g. React, Node.js, MongoDB"
                />
              </div>

              {/* Preferred Work Mode */}
              <div className="form-group">
                <label htmlFor="preferredWorkMode">
                  Preferred Work Mode
                </label>
                <select
                  id="preferredWorkMode"
                  name="preferredWorkMode"
                  value={profile.preferredWorkMode || 'Any'}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      preferredWorkMode: e.target.value
                    }))
                  }
                >
                  <option value="Any">Any</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                </select>
              </div>

              {/* Preferred Location */}
              <div className="form-group">
                <label htmlFor="preferredLocation">
                  Preferred Location
                </label>
                <input
                  type="text"
                  id="preferredLocation"
                  name="preferredLocation"
                  value={profile.preferredLocation || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      preferredLocation: e.target.value
                    }))
                  }
                  placeholder="e.g. San Francisco, CA"
                />
              </div>
            </div>

            {/* {/* Save button */}
            <div className="profile-actions">
                <button type="submit" disabled={saving}>
                    {saving ? 'Saving...' : 'Save Profile'}
                </button>
                {success && (
                    <p className="form-success">{success}</p>
                    )}


                {error && (
                    <p className="form-error">{error}</p>
                )}
                </div> 
          </form>
        </div>
      </div>
    </section>
  );
}

export default Profile