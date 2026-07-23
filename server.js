const login = require("./rotas/login") // chamar a biblioteca de rotas que criamos
const fale = require("./rotas/fale")
const admin = require("./rotas/admin")
const dev = require("./rotas/dev")
const register = require("./rotas/register")
const product = require("./rotas/product")
const funcionario = require("./rotas/funcionario")
const cupons = require("./rotas/cupons")

const session = require("express-session")
const sessionsave = require("express-mysql-session")(session)
const express = require("express") //Chamando a biblioteca express (gerencia o servidor)
const ejs = require("ejs") //Chamando a biblioteca ejs (motor de vizualiação que substitui o HTML)
const http = require("http") //Chamando q biblioteca http (protocolo de conexão entre cliente e servidor, responsavel por criar e deixar online)
const BodyParser = require("body-parser") //Chamando o bodyparser
const connect = require("./modules/database") //
const app = express() //Chamando as funções do express e armazenando dentro da variavel app
const porta = 50555 //Porta do servidor
const server = http.createServer(app) //Chamando o http e usando uma função dele mesmo e dizendo que vai utilizar o express (criamos o servidor)

const databaseSession = {
    host:"localhost",
    database: "sistema_nyne",
    user: "root",
    password: "181002",
}

const sessionStore = new sessionsave(databaseSession)

app.set("view engine" , "ejs") //usando a função set do express que precisa de 2 parametros (1 o que configurar) (2 qual a configuração pro 1)

//app.use = usar alguma coisa dentro do express
app.use(express.static(__dirname + "/publics")) // pedindo pro express utulizar um parametro chamado static que serve para definir um diretorio padrão para todos os arquivos que a pagina (client) tem acesso.
app.use(BodyParser.urlencoded({extended: false})) // usando o bodyparser no formato urlencoded (decodificar as informações enviadas) (extended como false para trazer so as informações que preciso)
app.use(BodyParser.json()) // como as informações vão ser mostradas
app.use(session({
    secret:"euilfghrywsaq",
    resave:true,
    saveUninitialized:true,
    cookie:{
        maxAge:30*24*60*60*1000
    },
    store:sessionStore,
}))
app.use("/login", login) // utilizando as rotas da nossa biblioteca
app.use("/fale", fale)
app.use("/admin", admin)
app.use("/dev", dev)
app.use("/register", register)
app.use("/product", product)
app.use("/funcionario", funcionario)
app.use("/cupons", cupons)

server.listen(porta, ()=>{
    console.log("online")
}) // deixando o server online 