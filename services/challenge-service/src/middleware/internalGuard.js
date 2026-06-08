// Inside User Service: middleware/internalGuard.js
const internalGuard = (req, res, next) => {
    const gatewayHeader = req.headers['x-user-id'];
    
    // Reject any requests attempting to hit port 8002 directly without gateway context
    if (!gatewayHeader) {
        return res.status(403).json({
            success: false,
            message: 'Access Denied: Direct microservice communication is forbidden.'
        });
    }
    
    // Bind the gateway identity directly into your local request context
    req.user = {
        id: req.headers['x-user-id'],
        email: req.headers['x-user-email'],
        role: req.headers['x-user-role']
    };
    
    next();
};

module.exports = internalGuard;
