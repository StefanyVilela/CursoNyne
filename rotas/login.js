const uploads = require("../modules/uploads") // chamando a biblioteca que foi configurado o multer
const router = require("express").Router()   // criando uma variavel que vai usar uma funçao do express chamada router(que server pra criar uma rotas)
const mysql = require("../modules/database")


router.get("/", (req , ress)=>{
    ress.render("login")
}) // Uma rota do tipo get (que serve pra renderizar um protocolo sem segurança) ("/" nome da rota) (ress = responde a requisição do cliente)

router.post("/", uploads.any(), (req , ress)=>{
    const sqlSelect = "SELECT * FROM usuarios WHERE email=? OR user=?"
    
    const database =[
        req.body.user,
        req.body.user
    ]
    mysql.query(sqlSelect, database, (err, result )=>{
        if(err){
            console.log(err.message)
            return ress.json({
                errdb:"Erro ao conectar"
            })
        }
        if(result[0].senha==req.body.password){
            req.session.user_id = result[0].userid
            ress.json({
                status:"Logado com sucesso"
            })
        }
        if(result[0].senha!=req.body.password){
            ress.json({
                senhaInvalida:"Senha incorreta"
            })
        }
        
    })
}) // Rota do tipo post (serve para receber dados, um protocolo com segurança) (req = armaneza todas as informações que o cliente enviou para o servidor)

module.exports = router // o module define o arquivo como uma biblioteca e o .exports ele define o que tem dentro do arquivo e pode ser utilizado fora dele