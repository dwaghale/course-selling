const express = require("express");
const app = express();

app.post("/user/signup", function(req, res){
  res.json({
    message : "signup ep"
  })
})

app.post("/user/signin", function(req, res){
  res.json({
    message : "signin ep"
  })
})

app.get("/user/purchases", function(req, res){
  res.json({
    message : "ownPurchase"
  })
})



app.get("/courses", function(req, res){
  res.json({
    message : "courses ep"
  })
})

app.post("/courses/purchase", function(req, res){
  res.json({
    message : "purchase ep"
  })
})




  

app.listen(3000);