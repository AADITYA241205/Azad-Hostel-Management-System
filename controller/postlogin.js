const express = require('express')
const fs = require('fs')
const path = require('path')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const cookie = require('cookie-parser')
const users = path.join('.//Database/users.json')
const hostels = path.join('.//Database/hostels.json')


function postlogin(req, res) {
    let userarr = JSON.parse(fs.readFileSync(users, 'utf-8'))
    let hostelarr = JSON.parse(fs.readFileSync(hostels, 'utf-8'))
    let u = userarr.find(usr => usr.email == req.body.useremail)
    let h = hostelarr.find(hos => hos.email == req.body.useremail)
    if (h != undefined) {
        let pass = bcrypt.compareSync(req.body.password, h.password)
        if (pass) {
            let token = jwt.sign({ 'h.email': h.email, 'h.password': h.password }, "chabi", { expiresIn: '1h' })
            res.cookie('jwttoken', token, { maxAge: 200000, httpOnly: true })
            res.render('hostel.ejs')
        }
        else {
            res.send("Wrong Password")
        }
    }
    else if (u == undefined) {
        res.send("Register First")
    }
    else if(u!=undefined) {
        let pass = bcrypt.compareSync(req.body.password, u.password)
        if (pass) {
            let token = jwt.sign({ 'u.email': u.email, 'u.password': u.password }, "chabi", { expiresIn: '1h' })
            res.cookie('jwttoken', token, { maxAge: 200000, httpOnly: true })
            console.log(req.body.role)
            if (req.body.role == u.role) {

                if (req.body.role == 'student') {
                    res.render('student.ejs')
                }
                else if (req.body.role == 'rector') {
                    res.render('rector.ejs')
                }
                else if (req.body.role == 'superadmin') {
                    res.render('superadmin.ejs')
                }
            }
            else {

                res.send("Select a valid role")
            }
        }
        else {
            res.send("Wrong Password")
        }
    }
    else{
        res.send("Wrong Details")
    }
}

module.exports = postlogin