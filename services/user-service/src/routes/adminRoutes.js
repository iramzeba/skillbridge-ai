const express = require('express')
const router = express.Router()

const authorize = require('../middleware/adminMiddleware')
const {getAllUsers,getUserDetails} = require('../controllers/adminController')

router.get('/',authorize('admin'),getAllUsers)
router.get('/:userId/userdetail',authorize('admin'),getUserDetails)

module.exports = router
