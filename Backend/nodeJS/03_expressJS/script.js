const express = require('express');
const app = express();

// middleware
app.use(function(req, res, next){
    console.log("A new request received at " + Date.now()) 
    next();
})

// routes
app.get("/", function(req, res){
    res.send("Champion mera bhai!!")
})

// app.get("/profile", function(req, res){
//     res.send("This is profile section!!!")
// })


// error ---> show on console
app.get("/profile", function(req, res, next){
    return next(new Error("Something went wrong"))
})
// show error msg on frontend side or web page
app.use(function(err, req, res, next){
    console.error(err.stack);
    res.status(500).send("Something broke!")
})


// server
app.listen(3000, function(){
    console.log("Server started on port 3000");
})
