const express= require('express')
const router = express.Router();
const {getAllWallet,getAlllWalletDetails,creditCoins,debitCoins,
withdrawalsApprove,withdrawalReject,ALLwithdrawals
} = require('../controllers/adminController')
const authorize = require('../middlewares/authMiddleware')


router.get('/',authorize('admin'),getAllWallet)
router.get('/:userId/detail',authorize('admin'),getAlllWalletDetails)
router.put('/credit',authorize('admin'),creditCoins)
router.put('/debit',authorize('admin'),debitCoins)
router.post('/:id/approve',authorize('admin'),withdrawalsApprove)
router.post('/:id/reject',authorize('admin'),withdrawalReject)
router.get('/withdarwals',authorize('admin'),ALLwithdrawals)





module.exports = router