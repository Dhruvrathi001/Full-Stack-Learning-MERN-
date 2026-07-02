const express = require('express')
const app = express()
const path = require('path')
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const userModel = require('./models/user')

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))
app.use(cookieParser())

app.get('/', (req, res) => {
  res.render('index')
})

app.post('/create', (req, res) => {
  let { username, email, password, age } = req.body

  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password, salt, async (err, hash) => {
      let createdUser = await userModel.create({
        username,
        email,
        password: hash,
        age
      })

      const token = jwt.sign({ email }, "secretKey")
      res.cookie("token", token)
      res.send(createdUser)
    })
  })
})

app.get('/login', (req, res) => {
  res.render('login')
})

app.post('/login', async (req, res) => {
  let user = await userModel.findOne({ email: req.body.email })
  if (!user) return res.send("Something went wrong!")

  bcrypt.compare(req.body.password, user.password, (err, result) => {
    if (!result) return res.send("Something went wrong!")

    const token = jwt.sign({ email: user.email }, "secretKey")
    res.cookie("token", token)
    res.render("logged_page")
  })
})

app.get('/logout', (req, res) => {
  res.cookie("token", "")
  res.redirect('/')
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
