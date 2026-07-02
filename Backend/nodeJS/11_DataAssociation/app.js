const express = require('express')
const app = express()
const path = require('path')
const cookieParser = require('cookie-parser')

const userModel = require('./models/user')
const postModel = require('./models/post')

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, 'public')))
app.use(cookieParser())

app.get('/', (req, res)=>{
    res.render('index')
})

app.get('/create', async (req, res)=>{
    let user = await userModel.create({
        username:"Dhruv",
        age: 25,
        email:"dhruvrathi362@gmail.com"
    })
    res.send(user)
})

app.get('/post/create', async (req, res)=>{
    let post = await postModel.create({
        postData: "Hello saare log kaise ho",
        user: "6968c92412b40ca44876eda2"
    })
    let user = await userModel.findOne({_id: "6968c92412b40ca44876eda2"})
    if (!user) return res.status(404).send("User not found")
    user.posts.push(post._id)
    await user.save()

    res.send({post, user})
})



app.listen(3000, ()=>{
    console.log('Server is running on http://localhost:3000')
})