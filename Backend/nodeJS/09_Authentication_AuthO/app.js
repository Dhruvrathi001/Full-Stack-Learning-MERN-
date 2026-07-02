// npm i jsonwebtoken bcrypt, cookie-parser, express
const cookieParser = require('cookie-parser')
const express = require('express')
const app = express()
bcrypt = require('bcrypt')
var jwt = require('jsonwebtoken');

app.use(cookieParser())

// app.get('/', (req, res)=>{
//     res.cookie("name", "Dhruv_Rathi")
//     res.send('Cookie Set') 
// })


// bcrypt
app.get('/', (req, res)=>{
    bcrypt.genSalt(10, (err, salt)=>{
        bcrypt.hash("myPlainTextPassword", salt, (err, hash)=>{
            console.log(hash);
// $2b$10$M36wxuZHvWQAB7rhDLXRfe4nvsZ8fQFTYwawjDGrykkogTrKtkr2K
        })
    })
})

app.get('/comparePassword', (req, res)=>{
    bcrypt.compare("myPlainTextPassword", "$2b$10$M36wxuZHvWQAB7rhDLXRfe4nvsZ8fQFTYwawjDGrykkogTrKtkr2K", (err, result)=>{
        console.log(result);
        // true
    })
})

app.get('/jwt', (req, res)=>{
    var token = jwt.sign({ email: 'dhruvrathi362@gmail.com' }, 'shhhhh_Its_SecretKey');
    res.cookie("token", token)
    // console.log(token);
    res.send('JWT Created and set in cookie')
})

app.get('/read', (req, res)=>{
    // console.log(req.cookies);
    // res.send('Read page') 
    let data = jwt.verify(req.cookies.token, "shhhhh_Its_SecretKey")
    console.log(data);
    
})

app.listen(3000)