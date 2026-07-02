const express = require('express')
const app = express()

const userModel = require('./usermodel')

app.get('/', (req, res)=>{
    res.send("Hello, MongoDB!")
})

app.get('/create', async (req, res)=>{
    // userModel.create(doc, callback)
    let createdUser = await userModel.create({
        name: "Dhruv Rathi",
        username: "dhruvrathi",
        email: "dhruvrathi123@gmail.com"
    })
    res.send(createdUser)
    console.log("User created")
})

app.get('/read', async (req, res)=>{
    // userModel.find()
    // userModel.findOne(findOne, callback)
    let users = await userModel.findOne({email: "dhruvrathi123@gmail.com"})
    res.send(users)
})

app.get('/update', async (req, res)=>{
    // userModel.findOneAndUpdate(findOne, update, options, callback)
    let updateUser = await userModel.findOneAndUpdate({username: "dhruvrathi"}, {email: "dhruvrathi362@gmail.com"}, {new: true})
    res.send(updateUser)
})

app.get('/delete', async (req, res)=>{
    // userModel.delete()
    let users = await userModel.findOneAndDelete({email: "dhruvrathi362@gmail.com"})
    res.send(users)
})

app.listen(3000);