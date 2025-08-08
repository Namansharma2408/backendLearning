require('dotenv').config()
const express = require('express')
const app = express()
const PORT = process.env

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res) => {
    res.send("Twitter url")
})

app.get('/login',(req,res) => {
    res.send('<h1>Pleaase login at my page</h1>')
})

app.get('/chai',(req,res) => {
    res.send('<h1> Which chai do you like ?</h1>')
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})
