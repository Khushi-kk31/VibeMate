import jwt from "jsonwebtoken";

const isAuth = (req, res, next)=>{
    try {
        let token = req.cookies?.token
        if(!token){
            return res.status(401).json({message: "Log In to see content"});
        }
        let verifyToken = jwt.verify(token, process.env.JWT_SECRET);
        // console.log(verifyToken)

        req.userId = verifyToken.userId;
        next();

    } catch (error) {
        console.log(error)
        return res.status(500).json({message: "isAuth Error: ", error});
    }
}

export default isAuth;