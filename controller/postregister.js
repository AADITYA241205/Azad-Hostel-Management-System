const express = require('express')
const fs = require('fs')
const path = require('path')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const cookie = require('cookie-parser')
const userschema = require('../models/userschema')
const users = path.join('.//Database/users.json')
const hostels = path.join('.//Database/hostels.json')

async function postregister(req, res) {
    // let userarr = JSON.parse(fs.readFileSync(users, 'utf-8'))
    // let u = userarr.find(usr => usr.email == req.body.useremail)
    // if (u != undefined) {
    //     res.send("Already Registerd")
    // }
    // else {
        // console.log(req.body.username)

        let hash = bcrypt.hashSync(req.body.password, 6)
        let newuser = new userschema({
            name: req.body.username,
            email: req.body.useremail,
            phnno: req.body.userphnno,
            password: hash,
            role: req.body.role

        })
        await newuser.save()
        // fs.writeFileSync(users, JSON.stringify(userarr), 'utf-8')
        res.render('login.ejs')
    // }
}

module.exports = postregister