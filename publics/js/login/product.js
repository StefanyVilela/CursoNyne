/* const name = document.getElementById("name")
const price = document.getElementById("price")
const imagem = document.getElementById("imagem")
const description = document.getElementById("description")

$("#product").on("submit", (evt)=>{
    evt.preventDefault()

    const formData = new FormData()

    formData.append("name", name.value)
    formData.append("price", price.value)
    formData.append("imagem", imagem.value)
    formData.append("description", description.value)

    $.ajax({
        url:"/product", 
        method:"post", 
        data: formData, 
        contentType: false, 
        processData: false,  
    })
}) */

$.ajax({
    url:"/product",
    method:"post",
    success:(data)=>{
        if(data.status){
            alert(data.status)
        }
        if(data.error){
            location.href= "/login"
        }
        if(data.errdb){
            alert(data.errdb)
        }
        if(data.notpermissions){
            location.href = "/login"
        }
    }
})