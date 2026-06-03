const multer = require("multer") // um middleware fica no meio da conexão cliente e servidor e serve para gerenciar uploads de arquivos e formularios
const path = require("path") // gerenciar diretorios ex:onde esta o arquivo
const uploads = multer() // pega as funções do multer

module.exports = uploads