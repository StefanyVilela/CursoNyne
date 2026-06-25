$.ajax({
    url:"/admin",
    method:"post",
    success:(data)=>{
        console.log(data)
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