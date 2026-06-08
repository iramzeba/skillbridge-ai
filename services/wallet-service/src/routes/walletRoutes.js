const express= require('express')
const router = express.Router();
const {getWallet,convertCoins,withdraw} = require('../controllers/walletController')

router.get('/',getWallet);
router.post('/convert',convertCoins)
router.post('/withdraw',withdraw)

module.exports = router