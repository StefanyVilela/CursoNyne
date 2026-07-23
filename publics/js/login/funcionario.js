const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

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

    formData.append("nome", nome.value) // append é uma função que serve para inserir algo no form data
    formData.append("user", user.value)
    formData.append("email", email.value)
    formData.append("password", password.value)

    $.ajax({ // ajax a função que conecta com o servidor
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
            if(data.invalid) {
                alert(data.invalid)
            }
        }
    })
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
                    <button title="Deletar" class="delete" id="butaodeletar-${id}" data-userid="${usuario.userid}">
                        <i class="fa-solid fa-trash" style="color: rgb(255, 59, 59);"></i>
                    </button>
                    <button title="Editar funcionário" class="delete" id="butaoeditar-${id}" data-userid="${usuario.userid}" data-nome="${usuario.nome}" data-email="${usuario.email}" data-user="${usuario.user}">
                        <i class="fa-regular fa-pen-to-square"></i>
                    </button>
                    <button title="Editar senha" class="editar-senha" id="butaoeditarsenha-${id}" data-userid="${usuario.userid}">
                        <i class="fa-regular fa-pen-to-square" style="border:none;"></i>
                    </button>
                </td>
            </tr>
        `
    })

    document.getElementById("tabela").innerHTML = html
    deletarusuarios()
    editarusuarios()
    editarsenha()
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
                       buscarusuarios()
                    }
                    
                }
            })
        })
    })
}

function editarusuarios(){
    const buttons = document.querySelectorAll("[id^='butaoeditar-']")
    buttons.forEach((button)=>{
        button.addEventListener("click", ()=>{
            document.getElementById("change_name").value=button.dataset.nome
            document.getElementById("change_user").value=button.dataset.user
            document.getElementById("change_email").value=button.dataset.email
            document.getElementById("change_usuarios").dataset.userid=button.dataset.userid
            window.abrirModalEdicao()
        })
    })
}

function editarsenha(){
    const buttons = document.querySelectorAll("[id^='butaoeditarsenha-']")
    buttons.forEach((button)=>{
        button.addEventListener("click", ()=>{
            document.getElementById("change_senhas").dataset.userid=button.dataset.userid
            window.abrirModalSenha()
        })
    })
}

$("#change_usuarios").on("submit", (evt)=>{
    evt.preventDefault()

    const nome = document.getElementById("change_name")
    const user = document.getElementById("change_user")
    const email = document.getElementById("change_email")

    const formData = new FormData()

    formData.append("nome", nome.value)
    formData.append("user", user.value)
    formData.append("email", email.value)
    formData.append("userid", evt.target.dataset.userid)

    $.ajax({
        url:"/funcionario/editar",
        method:"post",
        data: formData,
        contentType: false,
        processData: false,
        success:(data)=>{
            if(data.errdb){
                alert(data.errdb)
            }
            if(data.notpermissions){
                alert(data.notpermissions)
            }
            if(data.status){
                alert(data.status)
                evt.target.reset()
                buscarusuarios()
            }
        },
        error:(err)=>{
            console.log(err)
        }
    })
})

$("#change_senhas").on("submit", (evt)=>{
    evt.preventDefault()

    const password = document.getElementById("change_senha")
    const confirmar = document.getElementById("change_confirmar")

    const formData = new FormData()

    formData.append("password", password.value)
    formData.append("confirmar", confirmar.value)
    formData.append("userid", evt.target.dataset.userid)

    $.ajax({
        url:"/funcionario/editarsenha",
        method:"post",
        data: formData,
        contentType: false,
        processData: false,
        success:(data)=>{
            if(data.errdb){
                alert(data.errdb)
            }
            if(data.notpermissions){
                alert(data.notpermissions)
            }
            if(data.status){
                alert(data.status)
                evt.target.reset()
            }
        },
        error:(err)=>{
            console.log(err)
        }
    })
})

$("#filtrar_botao").on('click', () =>{
       document.getElementById("filtrar_funcionarios").hidden = false
})

$("#fechar_filtro").on('click', () => {
    document.getElementById("filtrar_funcionarios").hidden = true;
});

$("#filtrar_overlay").on('click', () => {
    document.getElementById("filtrar_funcionarios").hidden = true;
});

$("#filtrar_user").on("submit", (evt)=>{
    evt.preventDefault()

    const nome = document.getElementById("filtrar_nome")
    const email = document.getElementById("filtrar_email")
    const id = document.getElementById("filtrar_id")

    const formData = new FormData()

    formData.append("nome", nome.value)
    formData.append("email", email.value)
    formData.append("id", id.value)

    $.ajax({
        url:"/funcionario/filtrar",
        method:"post",
        data: formData,
        contentType: false,
        processData: false,
        success: (data)=>{
            if(data.errdb){
                alert(data.errdb)
            }
            if(data.notpermissions){
                alert(data.notpermissions)
            }
            if(data.status){
                tabelafuncionarios(data.selectUsuarios)
            }
        }
    })

})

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

document.addEventListener('DOMContentLoaded', () => {
    const divFormulario = document.getElementById('div_formulario');
    const formUsuarios = document.getElementById('change_usuarios');

    function abrirModal() {
        divFormulario.hidden = false;
        requestAnimationFrame(() => {
            divFormulario.classList.add('show');
        });
    }

    function fecharModal() {
        divFormulario.classList.remove('show');
        setTimeout(() => {
            divFormulario.hidden = true;
        }, 300);
    }

    formUsuarios.addEventListener('click', (e) => {
        const rect = formUsuarios.getBoundingClientRect();
        const clickedX = e.clientX - rect.left;
        const clickedY = e.clientY - rect.top;

        if (clickedX > rect.width - 40 && clickedY < 35) {
            fecharModal();
        }
    });

    divFormulario.addEventListener('click', (e) => {
        if (e.target === divFormulario) {
            fecharModal();
        }
    });

    window.abrirModalEdicao = abrirModal;
});

document.addEventListener('DOMContentLoaded', () => {
    const divSenhaFormulario = document.getElementById('div_senha_formulario');
    const formSenhas = document.getElementById('change_senhas');

    function abrirModalSenha() {
        divSenhaFormulario.hidden = false;
        requestAnimationFrame(() => {
            divSenhaFormulario.classList.add('show');
        });
    }

    function fecharModalSenha() {
        divSenhaFormulario.classList.remove('show');
        setTimeout(() => {
            divSenhaFormulario.hidden = true;
        }, 300);
    }

    formSenhas.addEventListener('click', (e) => {
        const rect = formSenhas.getBoundingClientRect();
        const clickedX = e.clientX - rect.left;
        const clickedY = e.clientY - rect.top;

        if (clickedX > rect.width - 40 && clickedY < 35) {
            fecharModalSenha();
        }
    });

    divSenhaFormulario.addEventListener('click', (e) => {
        if (e.target === divSenhaFormulario) {
            fecharModalSenha();
        }
    });

    window.abrirModalSenha = abrirModalSenha;
});