const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

const {userRouter} = require("./routes/user");
const {adminRouter} = require("./routes/admin");
const {courseRouter} = require("./routes/course");



app.use("/user" , userRouter);
app.use("/admin" , adminRouter);
app.use("/course" , courseRouter);
  


async function main() {
  await mongoose.connect("mongodb+srv://shivamwaghale23_db_user:0NGObFBsPVdWsY5M@shopsphere-cluster.fo45uqf.mongodb.net/courseSelling");
  app.listen(3000);
  console.log("listening on 3000 port");
}
main();
  

