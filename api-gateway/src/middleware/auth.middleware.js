const jwt = require('jsonwebtoken');

const authenticate = async (req, res, next) => {
    // 💡 Moved out of try/catch to ensure it ALWAYS prints, regardless of token issues!
    console.log("🎯 Entering Authenticate Middleware for URL:", req.originalUrl);
    
    try {
        const publicRoutes = [
            '/api/auth/login',
            '/api/auth/register',
            '/health'
        ];
        
        if (publicRoutes.includes(req.originalUrl)) {
            console.log("🟢 Public route detected, skipping authentication.");
            return next();
        }

        const authHeader = req.headers.authorization;
        if (!authHeader) {
            console.log("❌ Authentication failed: Missing authorization header");
            return res.status(401).json({
                success: false,
                message: 'Unauthorized: No token provided'
            });
        }

        // Fix parsing strategy to support varying header space syntax cleanly
        const parts = authHeader.split(' ');
        if (parts.length !== 2 || parts[0] !== 'Bearer') {
            console.log("❌ Authentication failed: Token layout must be 'Bearer <token>'");
            return res.status(401).json({
                success: false,
                message: 'Invalid token format'
            });
        }

        const validToken = parts[1];
        const decoded = jwt.verify(validToken, process.env.JWT_SECRET);
        
        req.user = decoded;
       
        console.log("✅ Token verified successfully for user:", decoded.id);
        return next();

    } catch (error) {
        // 💡 Log the actual cryptographic or structural error so you can debug instantly
        console.error("❌ JWT Verification Error Context:", error.message);
        
        return res.status(401).json({
            success: false,
            message: 'Unauthorized: Invalid or expired token'
        });
    }
};

module.exports = authenticate;
