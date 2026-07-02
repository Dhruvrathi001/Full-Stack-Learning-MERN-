const express = require('express')
const app = express()
const path = require('path')
const cookieParser = require('cookie-parser')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const crypto = require('crypto')
const multer = require('multer')
const upload = require('./config/multerconfig')


const userModel = require('./models/user')
const postModel = require('./models/post')

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))
app.use(cookieParser())


app.get('/', (req, res) => {
  res.render('index')
})

app.post('/register', upload.single("profilepic"), async (req, res) => {
  let { email, password, username, name, age } = req.body
  
  let user = await userModel.findOne({ email })
  if (user) return res.status(500).render('alreadyRegistered')
    
    bcrypt.genSalt(10, (err, salt) => {
      bcrypt.hash(password, salt, async (err, hash) => {
        let user = await userModel.create({
          username,
          email,
          age,
          name,
          password: hash,
          profilepic: req.file ? req.file.filename : "default.png"
      })

      let token = jwt.sign({ email: user.email, userid: user._id }, "secretKey")
      res.cookie("token", token)
      res.render('registered')
    })
  })
})

app.get('/login', (req, res) => {
  res.render('login')
})

app.post('/login', async (req, res) => {
  let { email, password } = req.body

  let user = await userModel.findOne({ email })
  if (!user) return res.status(500).render('somethingWentWrong')

  bcrypt.compare(password, user.password, (err, result) => {
    if (!result) return res.status(500).redirect("/login")

      let token = jwt.sign({ email: user.email, userid: user._id }, "secretKey")
      res.cookie("token", token)
      res.status(200).redirect("/profile")
  })
})

app.get('/logout', (req, res) => {
  res.cookie("token", "")
  res.redirect('/login')
})

app.get('/profile', isLoggedIn, async(req, res) => {
  let user = await userModel.findOne({email: req.user.email})
  console.log(user)
  res.render('profile', {user})
})

app.get('/posts', isLoggedIn, async(req, res)=>{
  let user = await userModel.findOne({email: req.user.email}).populate("posts")
  res.render('posts', {user})
})

app.post('/post', isLoggedIn, upload.single("postImage"), async(req, res)=>{
  let user = await userModel.findOne({email: req.user.email})

  let {title, postData, postImage} = req.body

  let post = await postModel.create({
    user: user._id,
    title: title,
    postData: postData,
    postImage: req.file ? req.file.filename: ""
  })
  user.posts.push(post._id)
  // user.profilepic = req.file.filename
  await user.save()

  res.redirect('/posts')
})

app.get('/like/:id', isLoggedIn, async(req, res)=>{
  let post = await postModel.findOne({_id: req.params.id}).populate('user')
  
  if(post.likes.indexOf(req.user.userid) === -1){
    post.likes.push(req.user.userid)
  }
  else{
    post.likes.splice(post.likes.indexOf(req.user.userid), 1)
  }

  await post.save()
  res.redirect('/posts')
})

app.get('/edit/:id', isLoggedIn, async(req, res)=>{
  let user = await userModel.findOne({email: req.user.email}).populate('posts')
  let post = await postModel.findById(req.params.id).populate('user')
  res.render('edit', {post, user})
})

app.post('/update/:id', isLoggedIn, upload.single("postImage"), async(req, res)=>{
  let post = await postModel.findOneAndUpdate({_id: req.params.id}, {title: req.body.title, postData: req.body.postData, postImage: req.file.filename}).populate('user')
  res.redirect('/posts')
})

// delete a post by id
app.get('/delete/post/:id', isLoggedIn, async (req, res) => {
  let post = await postModel.findById(req.params.id)
  if (!post) return res.send("Post not found")

  // only owner can delete
  if (post.user.toString() !== req.user.userid) return res.send("Not allowed")

  await postModel.findByIdAndDelete(req.params.id)

  let user = await userModel.findById(req.user.userid)
  user.posts = user.posts.filter(p => p.toString() !== req.params.id)
  await user.save()

  res.redirect('/posts')
})

/* --------------------- DELETE ACCOUNT --------------------- */
app.get('/delete/account', isLoggedIn, async (req, res) => {
  await postModel.deleteMany({ user: req.user.userid })
  await userModel.findByIdAndDelete(req.user.userid)

  res.cookie("token", "")
  res.send("Account deleted successfully")
})

// ------------------------MiddleWare---------------------------
function isLoggedIn(req, res, next){
    if(req.cookies.token === "") res.send("You must be logged in")
    try {
        let data = jwt.verify(req.cookies.token, "secretKey")
        req.user = data
        next()
      } catch (err) {
        return res.redirect("/login")
      }
  }

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})