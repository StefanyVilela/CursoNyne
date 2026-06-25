const name = document.getElementById("name")
const user = document.getElementById("user")
const email = document.getElementById("email")
const password = document.getElementById("password")

$("#register").on("submit", (evt)=>{
    evt.preventDefault()

    const formData = new FormData() 
 
    formData.append("name", name.value) 
    formData.append("user", user.value)
    formData.append("email", email.value) 
    formData.append("password", password.value)

    $.ajax({ // ajax conectar com o servidor
        url:"/register", 
        method:"post", 
        data: formData, 
        contentType: false, 
        processData: false, 
        success: (data)=>{
            if(data.errdb){
                alert(data.errdb)
            }
            if(data.invalidRegister){
                alert(data.invalidRegister)
            }
            if(data.sucess){
                alert(data.sucess)
            }
        }
    })
    
})