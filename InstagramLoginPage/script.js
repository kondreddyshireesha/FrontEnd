const Password=document.querySelectorAll(".password");
const toggle=document.getElementById("togglePassword");
toggle.addEventListener("click",function(){
    if(Password.type==="password"){
        Password.type="text";
    }
    else{
        Password.type="password";
    }
});

