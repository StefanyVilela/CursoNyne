const router = require("express").Router()
const uploads = require("../modules/uploads")
const mysql = require("../modules/database")

router.get("/", (req , ress)=>{
    ress.render("register")
})

router.post("/", uploads.any(), (req , ress)=>{
    const sqlInsertInto = "INSERT INTO usuarios (nome, senha, email, user) VALUES (?,?,?,?)"
    const sqlSelect = "SELECT * FROM usuarios WHERE email=? OR user=?"

    const database = [
        req.body.email, 
        req.body.user
    ]
    mysql.query(sqlSelect, database, (err, result)=>{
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

        const database = [
            req.body.name,
            req.body.password,
            req.body.email,
            req.body.user
        ]
        mysql.query(sqlInsertInto, database, (err, result)=>{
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