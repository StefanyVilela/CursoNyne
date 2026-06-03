const express = require("express")
const router = express.Router()
const encodes = require("../modules/encodes")

router.get("/", (req , ress)=>{
    const username = "Amanda"
    const password = "1234"
    const email = "amanda@gmail.com"
    const user = "amanda.1"
    const codepass = encodes.codepass(password)

    console.log(password)
    console.log(codepass)
})

module.exports = router 

