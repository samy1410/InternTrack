
const express = require('express')
const Profile = require('../models/Profile')

const router = express.Router()

// Get student profile
router.get('/', async (req, res) => {
  try {
    let profile = await Profile.findOne()

    if (!profile) {
      profile = await Profile.create({ fullName: 'Student' })
    }

    res.json({ success: true, data: profile })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// Update student profile
router.put('/', async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    )

    res.json({ success: true, data: profile })
  } catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
})

module.exports = router
