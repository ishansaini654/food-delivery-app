import jwt from "jsonwebtoken"

const authMiddleware = async(req,res,next) => {
    const{token} = req.headers;  // headers me token data dale ga request aaye gi from postman.
    // console.log(token);
    if(!token){
        return res.json({success:false,message:"Not authorized login again"}) 
    }
    try{
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        // console.log("Token_decode",token_decode);
        req.userId = token_decode.id;
        // console.log("iiiiiiiiii:",req.userId);
        next();  // used to call the function which is writen next inside cartRoute which is addToCart.
    }catch(error){
        console.log(error);
        res.json({success:false,message:"error"})
    }

}
export default authMiddleware;
