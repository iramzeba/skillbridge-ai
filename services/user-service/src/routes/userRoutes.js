const express = require('express');
const router = express.Router()

const {createProfile,getProfile,addXp} = require('../controllers/userController')


router.post('/',createProfile)
router.get('/',getProfile)
router.put('/xp/:userId',addXp)

module.exports = router