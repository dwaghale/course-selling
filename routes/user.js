
// const express = require("express");
// const Router = express.Router;

const {Router} = require("express");
const userRouter = Router();



userRouter.post("/signup", function(req, res){
  res.json({
    message : "signup ep"
  })
})
userRouter.post("/signin", function(req, res){
  res.json({
    message : "signin ep"
  })
})

userRouter.get("/purchases", function(req, res){
  res.json({
    message : "ownPurchase"
  })
})


module.exports = {
  userRouter : userRouter
}