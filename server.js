const express = require('express')
const app = express()
const path = require("path");
const timeCheck = require('./middleware/timeCheck')
const port = 3000

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(timeCheck)

app.get('/', (req, res) => {
  res.render("home", {title:"Home"})
})

app.get('/services', (req, res) => {
  res.render("services", {title:"Our Services"})
})

app.get('/contact', (req, res) => {
  res.render("contact", {title:"Contact Us"})
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
