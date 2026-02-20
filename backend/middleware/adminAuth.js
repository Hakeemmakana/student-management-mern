import jwt from 'jsonwebtoken'

const adminAuth=(req,res,next)=>{
    const token=req.headers.authorization?.split(' ')[1]
  
    if(!token) return res.status(401).json({ message: "No token provided" })

       try {
        console.log(token,process.env.JWT_SECRET)
        
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        console.log(decoded)
        
    //      if (decoded.isAdmin) {
    //   return res.status(403).json({ message: "Admins cannot access user routes" });
    // }

        req.user=decoded
        next()
       } catch (error) {
        console.log('error in adminAuth field',error)
        
       } 
}
export default adminAuth