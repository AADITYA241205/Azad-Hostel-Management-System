const express = require('express')
const fs = require('fs')
const path = require('path')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const cookie = require('cookie-parser')
const mongoose = require('mongoose')
const users = path.join(__dirname, 'Database', 'users.json')
const hostels = path.join(__dirname, 'Database', 'hostels.json')
const userschema =  require('./models/userschema')


const postregister = require('./controller/postregister')
const postlogin  = require('./controller/postlogin')
const hostelregi = require('./controller/hostelregi')


const server = express()
server.use(express.json({ limit: '100kb' }));
server.use(express.urlencoded({ extended: true }));
server.set('view engine', 'ejs')


server.get('/', (req, res) => {
    res.send("AZAD MMS")
})
server.get('/register', (req, res) => {
    res.render('register.ejs')
})

server.post('/register', postregister)

server.get('/login', (req, res) => {
    res.render('login.ejs')
})

server.post('/login', postlogin)

server.post('/hostelreg', hostelregi)


mongoose.connect('mongodb://localhost:27017/azadmms_db').then((err,data)=>{
    server.listen(5000, () => {
        console.log("Server is listening")
    })
    console.log("Database is connected to the server succesfully")
})
