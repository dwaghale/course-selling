const {Router} = require("express");
const adminRouter = Router();
const {adminModel} = require("../db");


adminRouter.post("/signup", function(req, res){
  res.json({
    message : " admin signup ep"
  })
})


adminRouter.post("/signin", function(req, res){
  res.json({
    message : "admin signin ep"
  })
})

module.exports = {
  adminRouter : adminRouter
}