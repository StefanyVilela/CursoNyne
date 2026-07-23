const router = require("express").Router()
const uploads = require("../modules/uploads")
const mysql = require("../modules/database")

router.get("/", (req , ress)=>{
    ress.render("funcionario")
})

router.post("/deletar", (req, ress)=>{
    const sqlSelect = "SELECT * FROM permissions WHERE userid=? AND name=?"
    const sqlDelete = "DELETE FROM usuarios WHERE userid=?"

    const database = [
        req.session.user_id,
        "deletarusuarios"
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
            mysql.query(sqlDelete, [req.body.userid], (err)=>{
                if(err){
                    console.log(err.message)
                    return ress.json({
                        errdb:"erro"
                    })
                }
                ress.json({status:"Sucesso ao deletar!"})
            })
        })
    }
    else{
        ress.json({error:"Você não é permitido!"})
    }
})

router.post("/editar", uploads.any(), (req, ress)=>{
    const sqlSelect = "SELECT * FROM permissions WHERE userid=?"
    const sqlUpdate = "UPDATE usuarios SET nome=?, email=?, user=? WHERE userid=?"

    const database = [
        req.session.user_id,
        "deletarusuarios"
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

            const database= [
                req.body.nome,
                req.body.email,
                req.body.user,
                req.body.userid
            ]

            mysql.query(sqlUpdate, database, (err)=>{
                if(err){
                    console.log(err.message)
                    return ress.json({
                        errdb:"erro"
                    })
                }
                ress.json({status:"Sucesso ao editar usuário!"})
            })
        })
    }
    else{
        ress.json({error:"Você não é permitido!"})
    }
})

router.post("/editarsenha", uploads.any(), (req, ress)=>{
    const sqlSelect = "SELECT * FROM permissions WHERE userid=?"
    const sqlUpdate = "UPDATE usuarios SET senha=? WHERE userid=?"

    const database = [
        req.session.user_id,
        "deletarusuarios"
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

            const database= [
                req.body.password,
                req.body.userid
            ]

            mysql.query(sqlUpdate, database, (err)=>{
                if(err){
                    console.log(err.message)
                    return ress.json({
                        errdb:"erro"
                    })
                }
                ress.json({status:"Sucesso ao editar senha!"})
            })
        })
    }
    else{
        ress.json({error:"Você não é permitido!"})
    }
})

router.post("/", uploads.any(), (req , ress)=>{
    const sqlSelect = "SELECT * FROM permissions WHERE userid=? AND name=?"

    const database = [
        req.session.user_id,
        "funcionariomodule"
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

router.post("/registrar", uploads.any(),(req , ress)=>{
    const sqlInsertInto = "INSERT INTO usuarios (nome, senha, email, user) VALUES (?,?,?,?)"
    const sqlSelect = "SELECT * FROM permissions WHERE userid=? AND name=?"
    const sqlUserEmail = "SELECT * FROM usuarios WHERE user=? OR email=?"

    const database = [
        req.session.user_id,
        "funcionariomodule"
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

            const database = [
                req.body.user,
                req.body.email
            ]

            mysql.query(sqlUserEmail, database, (err, result)=>{
                if(err){
                    console.log(err.message)
                    return ress.json({
                        errdb:"erro"
                    })
                }
                if(result[0]){
                    let message = null
                    if(result[0].user==req.body.user){
                        message="User já em uso!"
                    }
                    if(result[0].email==req.body.email){
                        message="Email já em uso"
                    }
                    return ress.json({
                        invalid:message
                    })
                }
                const database = [
                    req.body.nome,
                    req.body.password,
                    req.body.email,
                    req.body.user
                ]
                mysql.query(sqlInsertInto, database, (err, result)=>{
                    if(err){
                        return ress.json({
                            erro:"Erro ao inserir"
                        })
                    }
                })

                ress.json({status:"Bem vindo!"})
            })
        })
    }
    else{
        ress.json({error:"Você não é permitido!"})
    }
})

router.post("/usuarios", (req , ress)=>{
    const selectUsuarios ="SELECT * FROM usuarios"
    const sqlSelect = "SELECT * FROM permissions WHERE userid=? AND name=?"

    const database = [
        req.session.user_id,
        "funcionariomodule"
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
            mysql.query(selectUsuarios, (err, result)=>{
                if(err){
                    console.log(err.message)
                    return ress.json({
                        errdb:"erro"
                    })
                }
                ress.json({
                    resultado:result,
                    status:true
                })
            })
        })  
    }
    else{
        ress.json({error:"Você não é permitido!"})
    }
})

router.post("/filtrar", uploads.any(), (req , ress)=>{
    const sqlSelect = "SELECT * FROM permissions WHERE userid=? AND name=?"
    const sqlFilter = "SELECT * FROM usuarios"

    const database = [
        req.session.user_id,
        "funcionariomodule"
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
            mysql.query(sqlFilter, (err,result)=>{
                if(err){
                    console.log(err.message)
                    return ress.json({
                        errdb:"erro"
                    })
                }
                let usuarios = result
                if((/[a-zA-Z]/).test(req.body.nome)){
                    let cache = []
                    usuarios.forEach((usuario)=>{
                        const name = usuario.nome.toLowerCase()
                        const name2 = req.body.nome.toLowerCase()
                        if(name.includes(name2)){
                            cache.push(usuario)
                        }
                    })
                    usuarios = cache
                }
                if((/[a-zA-Z]/).test(req.body.email)){
                    let cache = []
                    usuarios.forEach((usuario)=>{
                        const email = usuario.email.toLowerCase()
                        const email2 = req.body.email.toLowerCase()
                        if(email.includes(email2)){
                            cache.push(usuario)
                        }
                    })
                    usuarios = cache
                }
                if(Number(req.body.id) != 0){
                    let cache = []
                    usuarios.forEach((usuario)=>{
                        if(usuario.userid == req.body.id){
                            cache.push(usuario)
                        }
                    })
                    usuarios = cache
                }
                ress.json({
                    status: "Sucesso",
                    selectUsuarios: usuarios,
                })
            })
        })
    }
})


module.exports = router