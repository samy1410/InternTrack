
const mongoose = require('mongoose')

const profileSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    college: { type: String, default: '' },
    degree: { type: String, default: '' },
    graduationYear: { type: String, default: '2027' },
    targetRole: { type: String, default: '' },
    interests: { type: String, default: '' },
    skills: { type: String, default: '' },
    preferredWorkMode: { type: String, default: 'Any' },
    preferredLocation: { type: String, default: '' }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Profile', profileSchema)
