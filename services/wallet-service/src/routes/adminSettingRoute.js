const express= require('express')
const router = express.Router();


const authorize = require('../middlewares/authMiddleware')
const {createSetting,getSetting,updateSetting} = require('../controllers/adminSettingController')


router.post('/settings',authorize('admin'),createSetting)
router.get('/settings',authorize('admin'),getSetting)
router.put('/settings',authorize('admin'),updateSetting)




module.exports = router