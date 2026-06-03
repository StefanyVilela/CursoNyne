const express = require("express")
const uploads = require("../modules/uploads")
const router = express.Router()

router.get("/", (req , ress)=>{
    ress.render("fale")
})

router.post("/", uploads.any(), (req , ress)=>{
    console.log("Nome:")
    console.log(req.body.name)
    console.log("Contato:")
    console.log(req.body.contact)
    console.log("Email:")
    console.log(req.body.email)
    console.log("Endereço:")
    console.log(req.body.endereco)
    console.log("Duvida:")
    console.log(req.body.duvida)
})

module.exports = router