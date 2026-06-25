
$.ajax({
    url:"/cupons", 
    method:"post",
    success:(data)=>{
        if(data.status){
            alert(data.status)
        }
        if(data.error){
            location.href = "/login"
        }
        if(data.errdb){
            alert(data.errdb)
        }
        if(data.notpermissions){
            location.href = "/login"
        }
    }
})