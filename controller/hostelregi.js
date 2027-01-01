const express = require('express')
const fs = require('fs')
const path = require('path')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const cookie = require('cookie-parser')
const users = path.join('.//Database/users.json')
const hostels = path.join('.//Database/hostels.json')
const hostelschema = require('../models/hostelschema')


async function hostelregi(req,res){
    // let hostelarr = JSON.parse(fs.readFileSync(hostels, 'utf-8'))
    let hostregpass = bcrypt.hashSync(req.body.hostelpassword, 6)

    let newhostel = new hostelschema({
        name: req.body.hostelname,
        email: req.body.hostelemail,
        password: hostregpass,
        rector: req.body.rector
    })

    await newhostel.save()
    // hostelarr.push(hobj)
    // fs.writeFileSync(hostels, JSON.stringify(hostelarr), 'utf-8')
    res.send("Registered")

}

module.exports = hostelregi