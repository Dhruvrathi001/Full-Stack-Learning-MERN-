const express = require('express');
const path = require('path');
const fs = require('fs');
const { log } = require('console');

const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Function to convert string to Title Case
const titleCase = (str) => {
  return str
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' '); // MyTaskName
};

// Home Route
app.get('/', (req, res) => {
  fs.readdir('./files', (err, files) => {
    if (err) return console.log(err);
    res.render('index', { files });
  });
});

// Read File
app.get('/files/:filename', (req, res) => {
  const filename = path.basename(req.params.filename);
  fs.readFile(`./files/${filename}`, 'utf-8', (err, fileData) => {
    if (err) return res.send("OOPS.....File not found");
    else {
       log(fileData);
       res.render('show', { filename, fileData });
    }
  });
});

// Edit File Route
app.get('/edit/:filename', (req, res)=>{
  res.render('edit', {filename: req.params.filename})
})

// Edit file POST Route
app.post('/edit', (req, res)=>{
  log(req.body);
  fs.rename(`./files/${req.body.previousTitle}`, `./files/${req.body.newTitle}.txt`, (err)=>{
    if(err) return console.log(err);
    res.redirect('/')
  })
})

app.post('/create', (req, res) => {
  const fileName = titleCase(req.body.title);
  fs.writeFile(`./files/${fileName}.txt`, req.body.details, (err) => {
    if (err) console.log(err);
    else console.log("File Created!");
    res.redirect('/');
  });
});


app.listen(3000, () => {
  console.log("running....");
});
