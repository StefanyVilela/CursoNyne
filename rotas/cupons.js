const router = require("express").Router()
const uploads = require("../modules/uploads")
const mysql = require("../modules/database")

router.get("/", (req , ress)=>{
    ress.render("cupons")
})

router.post("/", uploads.any(), (req, ress) => {
    const sqlSelect = "SELECT * FROM permissions WHERE userid=? AND name=?"
    const database = [
        req.session.user_id,
        "cuponsmodule"
    ]

    if(req.session.user_id){
        mysql.query(sqlSelect, database, (err, result)=>{
            if(err){
                console.log(err.message)
                return ress.json({
                    errdb:"erro"
                })
            }
            if(!result[0]){
                return ress.json({
                    notpermissions:"Sem permissão"
                })
            }
            ress.json({status:"Bem vindo!"})
        })
        
    }
    else{
        ress.json({error:"Você não é permitido!"})
    }
        })


module.exports = router