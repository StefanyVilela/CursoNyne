const express = require("express")
const uploads = require("../modules/uploads")
const router = express.Router()
const mysql = require("../modules/database")

router.get("/", (req , ress)=>{
    ress.render("register")
})

router.post("/", uploads.any(), (req , ress)=>{
    mysql.query(`SELECT * FROM usuarios WHERE email="${req.body.email}" OR user="${req.body.user}"` , (err, result)=>{
        if(err){
            console.log(err.message)
            return ress.json({
                errdb:"Erro"
            })
        }
       
        if(result[0]){
            return ress.json({
                invalidRegister:"Já esta em uso"
            })
        }

        mysql.query(`INSERT INTO usuarios (nome, senha, email, user) VALUES ("${req.body.name}", "${req.body.password}", "${req.body.email}", "${req.body.user}")`, (err, result)=>{
            if(err){
                console.log(err.message)
                return ress.json({
                    errdb:"Erro ao inserir"
                })
            }

            req.session.user_id = result.insertId
            ress.json({
                sucess:"Sucesso"
            })
        })
    })
})

module.exports = router