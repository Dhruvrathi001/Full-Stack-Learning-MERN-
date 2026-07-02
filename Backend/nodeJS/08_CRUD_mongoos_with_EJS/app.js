const express = require('express')
const app = express()
const path = require('path')
const userModel = require('./models/user')

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, 'public')))

// Home route
app.get('/', (req, res)=>{
    res.render('index')
})

// Create user
app.post('/create', async (req, res)=>{
    let {name, email, image} = req.body
    let user = await userModel.create({
        name,
        email,
        image
    })
    res.redirect('/read')
})

// Read users
app.get('/read', async (req, res)=>{
    const allUsers = await userModel.find()
    res.render('read',  {users: allUsers})
})

// Edit users
app.get('/edit/:userid', async(req, res)=>{
    let user = await userModel.findById(req.params.userid)
    res.render('edit', {user})
})

// Update users
app.post('/update/:userid', async(req, res)=>{
    let {name, email, image} = req.body
    let user = await userModel.findOneAndUpdate({_id: req.params.userid}, {name, email, image}, {new: true})
    res.redirect('/read')
})


// Delete users
app.get('/delete/:id', async(req, res)=>{
    let users = await userModel.findOneAndDelete({_id: req.params.id})
    res.redirect('/read')
})

app.listen(3000)