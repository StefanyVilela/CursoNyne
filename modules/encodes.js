const bcrypt = require("bcrypt")

const codepass = (password)=>{
    const salt = bcrypt.genSaltSync(10)
    const hash = bcrypt.hashSync(password, salt)
    return hash
}

module.exports = {
    bcrypt: bcrypt,
    codepass: codepass,
}