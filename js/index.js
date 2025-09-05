var signUpForm=document.getElementById("signUpForm");
var nameInputReg=document.getElementById("nameInputReg");
var emailInputReg=document.getElementById("emailInputReg");
var passInputReg=document.getElementById("passInputReg");
var errName=document.getElementById("errName");
var errEmail=document.getElementById("errEmail");
var errMsg=document.getElementById("errMsg");
var loginForm=document.getElementById("loginForm");
var errMsgLog=document.getElementById("errMsgLog");
var emailInput=document.getElementById("emailInput");
var passInput=document.getElementById("passInput");
var logOut=document.getElementById("logOut")
var text=document.getElementById("text")
var users = JSON.parse(localStorage.getItem("users") || "[]");

signUpForm?.addEventListener("submit",function(e){

   e.preventDefault();

    if(!nameInputReg.value.trim() || !emailInputReg.value.trim() || !passInputReg.value ){
        errMsg.innerHTML="All inputs is required";
        errMsg.classList.remove("d-none")
        return;
    }

    var user={
        name:nameInputReg.value.trim(),
        email:emailInputReg.value.trim(),
        pass:passInputReg.value
    }

    var emailRegex = /^[A-Za-z][a-z]{5,20}([0-9]{0,2})?@(gmail|yahoo)\.com$/;
    if(!emailRegex.test(user.email)){
        errMsg.innerHTML="Invalid email format, please try again.";
        errMsg.classList.remove("d-none")
        return;
    }
    var nameRegex=/^[A-Z][a-z]{2,}$/
     if(!nameRegex.test(user.name)){
        errMsg.innerHTML="Invalid name format, please try again.";
        errMsg.classList.remove("d-none")
        return;
    }
    var passRegex = /^[A-Za-z]{1,}/;
     if(!passRegex.test(user.pass)){
        errMsg.innerHTML="Invalid password format, Please try again.";
        errMsg.classList.remove("d-none")
        return;
    }

    if (users.find(u => u.email === user.email)){
        errMsg.innerHTML = "This email is already existing";
        errMsg.classList.remove("d-none");
        return;
    }
        users.push(user);
        errMsg.classList.add("d-none")
        localStorage.setItem("users",JSON.stringify(users));
        window.location.href="index.html"
})
loginForm?.addEventListener("submit",function(e){
  e.preventDefault();
   if(!emailInput.value.trim() || !passInput.value ){
        errMsgLog.innerHTML="All inputs is required";
        errMsgLog.classList.remove("d-none")
        return;
    }
    var user=users.find(u=> u.email === emailInput.value )
    if(!user){
        errMsgLog.innerHTML="this email not exist";
        errMsgLog.classList.remove("d-none");
        return;
    }
    if(user.pass !== passInput.value){
        errMsgLog.innerHTML="passward not correct please try again..";
        errMsgLog.classList.remove("d-none");
        return;
    }
    localStorage.setItem("loginUser",JSON.stringify(user));
    window.location.href="home.html";
})
if(document.querySelector(".home")){
    var loginUser=JSON.parse(localStorage.getItem("loginUser"))
    text.innerHTML=`${loginUser.name}`;
}
logOut?.addEventListener("click",function(e){
   e.preventDefault();
   localStorage.removeItem("loginUser");
   window.location.href="index.html"
})

