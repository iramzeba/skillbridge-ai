
const express = require('express')
const router = express.Router()
const {createProxyMiddleware} = require('http-proxy-middleware')

const services = require(
    '../config/service'
)
const authenticate = require('../middleware/auth.middleware')

// PROTECTED ROUTE

router.use((req, res, next) => {
   
    if (req.path === '/api/auth/login' || req.path === '/api/auth/register') {
        return next();
    }
   
    return authenticate(req, res, next);
});



//AUTH
router.use('/',createProxyMiddleware({
    target:services.AUTH_SERVICE,
    changeOrigin: true,
    pathFilter:'/api/auth'
  
}))

//user
router.use('/', async (req, res, next) => {
   
    if (req.path.startsWith('/api/user')) {
        return await authenticate(req, res, next);
    }
    next();
}, createProxyMiddleware({
    target: services.USER_SERVICE,
    changeOrigin: true,
   
    pathFilter: '/api/user', 
    on: {
        proxyReq: (proxyReq, req, res) => {
            console.log(`🟢 [v4 PROXY SUCCESS] Forwarding intact path: ${req.originalUrl}`);
            if (req.user) {
               
                proxyReq.setHeader('x-user-id', String(req.user.id || req.user._id || ''));
                proxyReq.setHeader('x-user-role', String(req.user.role || ''));
            }
        }
    }
}));


router.use('/', async (req, res, next) => {
   
    if (req.path.startsWith('/api/challenge')) {
        return await authenticate(req, res, next);
    }
    next();
}, createProxyMiddleware({
    target: services.CHALLENGE_SERVICE,
    changeOrigin: true,
   
    pathFilter: '/api/challenge', 
    on: {
        proxyReq: (proxyReq, req, res) => {
            console.log(`🟢 [v4 PROXY SUCCESS] Forwarding intact path: ${req.originalUrl}`);
            if (req.user) {
               
                proxyReq.setHeader('x-user-id', String(req.user.id || req.user._id || ''));
                proxyReq.setHeader('x-user-role', String(req.user.role || ''));
            }
        }
    }
}));

//wallet
router.use('/', async (req, res, next) => {
   
    if (req.path.startsWith('/api/wallet')) {
        return await authenticate(req, res, next);
    }
    next();
}, createProxyMiddleware({
    target: services.WALLET_SERVICE,
    changeOrigin: true,
   
    pathFilter: '/api/wallet', 
    on: {
        proxyReq: (proxyReq, req, res) => {
            console.log(`🟢 [v4 PROXY SUCCESS] Forwarding intact path: ${req.originalUrl}`);
            if (req.user) {
               
                proxyReq.setHeader('x-user-id', String(req.user.id || req.user._id || ''));
                proxyReq.setHeader('x-user-role', String(req.user.role || ''));
            }
        }
    }
}));
module.exports=router
