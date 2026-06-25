const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

menuBtn.addEventListener('click', () => {
    sidebar.style.left = sidebar.style.left === '0px' ? '-250px' : '0px';
    overlay.style.display = overlay.style.display === 'block' ? 'none' : 'block';
});

function fecharMenu() {
    sidebar.style.left = '-250px';
    overlay.style.display = 'none';
}


$("#funcionario").on("submit", (evt) => {
    evt.preventDefault()

    const nome = document.getElementById("nome")
    const user = document.getElementById("user")
    const email = document.getElementById("email")
    const password = document.getElementById("password")

    const formData = new FormData()

    if(password.value != document.getElementById("confirmar").value){
        alert("Senhas não coincidem")
        return
    }

    formData.append("nome", nome.value)
    formData.append("user", user.value)
    formData.append("email", email.value)
    formData.append("password", password.value)

    $.ajax({
        url: "/funcionario/registrar",
        method: "post",
        data: formData,
        contentType: false,
        processData: false,
        success: (data) => {
            if (data.status) {
                alert(data.status)
                buscarusuarios()
            }
            if (data.error) {
                location.href = "/login"
            }
            if (data.errdb) {
                alert(data.errdb)
            }
            if (data.notpermissions) {
                location.href = "/login"
            }
        }
    })
})

$.ajax({
    url: "/funcionario",
    method: "post",
    success: (data) => {
        if (data.status) {
            alert(data.status)
            buscarusuarios()
        }
        if (data.error) {
            location.href = "/login"
        }
        if (data.errdb) {
            alert(data.errdb)
        }
        if (data.notpermissions) {
            location.href = "/login"
        }
    }
})

function tabelafuncionarios(usuarios) {
    let html = ""
    usuarios.forEach((usuario, id)=>{
        html = html + `
            <tr>
                <td>${usuario.userid}</td>
                <td>${usuario.nome}</td>
                <td>${usuario.email}</td>
                <td>${usuario.user}</td>
                <td>
                    <button class="delete" id="butaodeletar-${id}" data-userid="${usuario.userid}">
                        ❌
                    </button>
                </td>
            </tr>
        `
    })

    document.getElementById("tabela").innerHTML = html
    deletarusuarios()
}

function deletarusuarios(){
    const buttons = document.querySelectorAll("[id^='butaodeletar-']")
    buttons.forEach((button)=>{
        button.addEventListener("click", ()=>{
            const dataToSend = {
                userid: button.dataset.userid
            }
            $.ajax({
                url:"/funcionario/deletar",
                method:"post",
                data: dataToSend,
                dataType: "json",
                success:(data)=>{
                    if(data.errdb){
                        alert(data.errdb)
                    }
                    if(data.notpermissions){
                        alert(data.permissions)
                    }
                    if(data.status){
                       alert(data.status)
                    }
                    
                }
            })
        })
    })
}

function buscarusuarios(){
    $.ajax({
        url:"/funcionario/usuarios",
        method:"post",
        success:(data)=>{
            if(data.errdb){
                alert(data.errdb)
            }
            if(data.notpermissions){
                alert(data.permissions)
            }
            if(data.status){
                tabelafuncionarios(data.resultado)
            }
            
        }
    })
}