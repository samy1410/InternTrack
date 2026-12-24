
const express = require('express')
const Profile = require('../models/Profile')

const router = express.Router()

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

router.put('/', async (req, res) => {
  try {
    let profile = await Profile.findOne();

    if (!profile) {
      profile = new Profile();
    }

    Object.assign(profile, req.body);

    await profile.save();

    res.json({
      success: true,
      data: profile
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
