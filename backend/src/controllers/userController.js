export const getMyProfile = (req,res) =>{
  return res.status(200).json({
    success:true,
    message:'Profile fetched successfully!',
    user:{
      id:req.user.userId,
      role:req.user.role
    }
  })
}