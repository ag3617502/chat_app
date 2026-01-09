const User = require("../../Schema/User");


const read = (req,res,next)=>{

     console.log(req.profile,'this is profile')
    res.json(req.profile)

}

module.exports=read