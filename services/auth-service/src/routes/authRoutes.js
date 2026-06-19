
const express = require('express')
const router = express.Router()
const {register,login,logout} = require('../controllers/authController')


router.post('/register',register)

router.post('/login',login)
router.post('/logout',logout)

router.get('/test',(req,res)=>{
    res.status(200).json({
        success:true,
        message:'hello world'
    })
})



module.exports = router
