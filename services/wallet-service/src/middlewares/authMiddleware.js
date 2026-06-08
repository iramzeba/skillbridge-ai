const authorize =(...roles)=> (req,res,next)=>{
    const role = req.headers['x-user-role'];
    if(!roles.includes(role)){
        return res.status(403).json({
            success:false,
            message:'Access denied'
        })
    }
    next();
}

module.exports=authorize