const {Router} = require("express");
const courseRouter = Router();

courseRouter.get("/preview", function(req, res){
  res.json({
    message : "courses ep"
  })
})

courseRouter.post("/purchase", function(req, res){
  res.json({
    message : "purchase ep"
  })
})

module.exports = {
  courseRouter : courseRouter
}