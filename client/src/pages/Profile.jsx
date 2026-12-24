
function Profile() {
  return (
    <section className="applications-section">
      <h2>Your Profile</h2>
      <p>Manage your student information.</p>

      <div className="profile-details">
        <div className="profile-avatar large">S</div>
        <h3>Student Profile</h3>
        <p>InternTrack account</p>

        <div className="profile-info">
          <p><strong>Graduation Year:</strong> 2027</p>
          <p><strong>Interests:</strong> AI/ML, Software Development</p>
          <p><strong>Career Goal:</strong> AI Engineer</p>
        </div>
      </div>
    </section>
  )
}

export default Profile
