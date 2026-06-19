const jwt = require('jsonwebtoken');

const authenticate = async (req, res, next) => {
    // 💡 Moved out of try/catch to ensure it ALWAYS prints, regardless of token issues!
    console.log("🎯 Entering Authenticate Middleware for URL:", req.originalUrl);
      console.log("cookie header:", req.headers.cookie);
console.log("parsed cookies:", req.cookies);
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

      let token = null

        if (req.headers.authorization?.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1]
            
           
        }else if(req.cookies?.token){
            token = req.cookies.token
        }
if(!token){
  console.log("❌ No token found in request");
  return res.status(401).json({
    success:false,
    message:"Unauthorized: No token provided"
  })
}
       

    
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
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
