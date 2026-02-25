import jwt from "jsonwebtoken";

export const verifyToken = async(req,res,next)=>{
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success:false,
                message: "Token is not available"
            })
        }
        const token = authHeader.split(" ")[1];

        const decode = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decode;
        next();
    } catch (error) {
        return res.status(500).json({
            success:false,
            message: "Invalid or expired token",
            devMessage: "AuthMiddleware"
        })
    }
}
