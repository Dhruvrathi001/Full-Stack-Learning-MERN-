const express = require('express')
const path = require('path')
const app = express()

// Middleware to parse JSON and URL-encoded data
app.use(express.json())
app.use(express.urlencoded({extended: true}))
// console.log(__dirname + '/public');
app.use(express.static(path.join(__dirname, 'public')))
app.set('view engine', 'ejs')


// Route
app.get('/', (req, res) => {
    // res.send("Chal raha hai bhai yeh page or server dono!!! welldone bhai")
    res.render("index")
})

// Static Routing 
app.get('/profile/dhruv', (req, res) => {
    res.send("This is dhruv's page")
})

// Dynamic Routing
app.get('/profile/:username', (req, res) => {
    res.send("Wellcome to the " + req.params.username + "'s Dynamic Rounting page")
    const username = req.params.username
    // res.render("username", {name:username})
})
app.get('/profile/:username/:age', (req, res) => {
    res.send("Wellcome, " + req.params.username + " & age = "+ req.params.age)
    // res.send("Age is " + req.params.age)
    // res.send(req.params)
})

app.listen(3000, ()=>{
    console.log("it's running....");
    
})
