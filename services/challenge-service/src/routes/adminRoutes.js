const express = require('express')
const router = express.Router()
const {createChallenge,updateChallenge,deleteChallenge,createReward,updateReward,
getRewards,deletereward
} = require('../controllers/adminController')
const authorize = require('../middleware/authMiddleware')

router.post('/',authorize('admin'),createChallenge)
router.put('/:challengeId/update',authorize('admin'),updateChallenge)
router.delete('/:challengeId/delete',authorize('admin'),deleteChallenge)

router.post('/rewards',authorize('admin'),createReward);
router.put('/rewards',authorize('admin'),updateReward);
router.get('/rewards',authorize('admin'),getRewards)
router.delete('/:id/rewards',authorize('admin'),deletereward)
module.exports = router