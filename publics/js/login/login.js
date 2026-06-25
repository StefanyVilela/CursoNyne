const user = document.getElementById("user") // Criamos uma variavel para o input User
const password = document.getElementById("password") // Criamos uma variavel para o input password

$("#login").on("submit", (evt)=>{
    evt.preventDefault()
     // Parametro do evento submit que previne o envio do formulario

    const formData = new FormData() //new = cria uma nova instancia para cada click, previne de misturar as informações 
    //criando uma variavel do tipo formdata que criptografa informações

    formData.append("user", user.value) //chama uma função do formdata que serve para inserir informações dentro dele (append precisa de dois parametros 1 chave o 2 valor)
    formData.append("password", password.value)

    $.ajax({ // ajax é uma função do jquery que serve para me conectar com o servidor
        url:"/login", // (obrigatoria) define a rota que eu vou me conectar com o servidor
        method:"post", // (obrigatoria) define o tipo da rota
        data: formData, // (consequencia) serve para enviar informações para o servidor
        contentType: false, // (conequencia do data) parametros que precisa configurar para o formularia seja enviado de forma correta
        processData: false, // (conequencia do data) =
        success: (data)=>{
            if(data.errdb){
                alert(data.errdb)
            }
            if(data.status){
                alert(data.status)
            }
            if(data.senhaInvalida){
                alert(data.senhaInvalida)
            }
        }
    })

}) 

// $(jquery) Uma biblioteca que serve para facilitar o codigo

