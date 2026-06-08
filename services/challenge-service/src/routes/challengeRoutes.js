const express = require('express')
const router = express.Router()
const {getChallenges,submitChallenge} = require('../controllers/challengeController')



router.get('/',getChallenges)
router.post('/:challengeId/submit',submitChallenge)


module.exports = router