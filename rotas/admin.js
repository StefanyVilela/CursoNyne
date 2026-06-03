const express = require("express")
const router = express.Router()

router.get("/", (req , ress)=>{
    ress.render("admin")
})

router.post("/", (req , ress)=>{
    if(req.session.user_id){
        ress.json({status:"Bem vindo administrador"})
    }
    else{
        ress.json({error:"Você não é administrador"})
    }
})

module.exports = router 