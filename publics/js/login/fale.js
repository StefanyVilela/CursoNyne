const name = document.getElementById("name")
const contact = document.getElementById("contact")
const email = document.getElementById("email")
const endereço = document.getElementById("endereco")
const duvida = document.getElementById("duvida")

$("#fale").on("submit", (evt)=>{
    evt.preventDefault() 

    const formData = new FormData() 
 
    formData.append("name", name.value) 
    formData.append("contact", contact.value)
    formData.append("email", email.value) 
    formData.append("endereco", endereço.value)
    formData.append("duvida", duvida.value)

    $.ajax({ 
        url:"/fale", 
        method:"post", 
        data: formData, 
        contentType: false, 
        processData: false, 
    })
}) 