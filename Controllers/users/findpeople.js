const User = require('../../Schema/User')


const findpeople = async(req,res)=>{

    try {    
    let following = req.profile.following
    console.log(following)
    following.push(req.profile._id)
    let users =  await User.find({_id : {$nin : following}}).select('name')
    res.json(users)
} catch (error) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    })
}
  
   


}

module.exports = findpeople