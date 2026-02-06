const express = require('express')

const contactDB = require('./Config/contactDB')

const contactrouter = require('./Routes/contact')

const app = express()

const port =5000



contactDB()

app.use(express.json())

app.use('/contact',contactrouter)

app.listen(port,console.log(`serveur yemchi${port}`))