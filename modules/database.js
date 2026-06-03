const mysql = require("mysql4")
const connect = mysql.createPool({
    host: "localhost",
    database: "sistema_nyne",
    user: "root",
    password: "181002",
})

connect.getConnection((err)=>{
    if(err){
        console.log("erro ao conectar")
    }
    else{
        console.log("conectado com o banco de dados")
    }
})

module.exports = connect