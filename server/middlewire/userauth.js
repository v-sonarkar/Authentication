import jwt from "jsonwebtoken";

const userAuth=async(req,res,next)=>{
    const {token} = req.cookies || {};

    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }
    try {
        const tokenDecod = jwt.verify(token, process.env.JWT_SECRET || "secret");
        if(tokenDecod.id){
            req.body.userId=tokenDecod.id;
        }
        else{
            return res.status(401).json({ message: "Invalid token" });
        }
        next();
    } catch (error) {
        console.error("Error in userAuth middleware:", error);
        return res.status(401).json({ message: "Invalid token" });
    }
};

export default userAuth;