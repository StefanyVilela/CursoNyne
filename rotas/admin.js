const router = require("express").Router()
const mysql = require("../modules/database")

router.get("/", (req , ress)=>{
    ress.render("admin")
})

router.post("/", (req , ress)=>{
    const sqlSelect = "SELECT * FROM permissions WHERE userid=? AND name=?"
    const database = [
        req.session.user_id,
        "adminmodule"
    ]

    if(req.session.user_id){
        mysql.query(sqlSelect, database, (err, result)=>{
            if(err){
                console.log(err.message)
                return ress.json({
                    errdb:"Erro"
                })
            }
            if(!result[0]){
                return ress.json({
                    notpermissions:"Sem permissão"
                })
            }
            ress.json({status:"Bem vindo administrador"})
        })
        
    }
    else{
        ress.json({error:"Você não é administrador"})
    }

})

module.exports = router 