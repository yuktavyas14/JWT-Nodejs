const express= require("express");
const auth = require("../middleware/auth");
const route= express.Router();


route.get('/dashboard',auth,(req,res)=>{
    res.json({message: `Welcome, user ID: ${req.user.id}` })
})

module.exports= route;