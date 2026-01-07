const passwordEl=document.getElementById("password");
const buttonEl=document.getElementById("btn");
const strengthEl=document.getElementById("strength");
const copyEl=document.getElementById("copy");
const restartEl=document.getElementById("res-btn");

//function to generate password
function generatePassword(){
    const chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let pwd="";
    const pwdlength=10;
    for(let i=0;i<pwdlength;i++){
        const randomIndex=Math.floor(Math.random()*chars.length)
        pwd+=chars[randomIndex];
    }
    passwordEl.textContent+=" - "+pwd;
    checkStrength(pwd);
}
//function to copy password
function copyPassword(){
    const pwd=passwordEl.textContent;
    if(!pwd){
        alert("no password to copy");
        return;
    }
    else{
        navigator.clipboard.writeText(pwd);
        alert("password copied to clipboard");
    }}
    //strength checking
    function checkStrength(pwd){
        
if(!pwd){
    strengthEl.textContent="no password"
    return;
}
if(pwd.length>=6 && /[A-Z]/.test(pwd)&& /[0-9]/.test(pwd) && /[a-z]/.test(pwd)){
    strengthEl.textContent="strong";
    strengthEl.style.color="green";
}else if(pwd.length<=6){
    strengthEl.textContent="weak";
    strengthEl.style.color="red";
}
else if(pwd>=6 && (/[A-Z]/.test(pwd) || /[0-9]/.test(pwd))){
    strengthEl.textContent="medium";
    strengthEl.style.color="orange";
}

}
//function to restart
function restartThis(){
    passwordEl.textContent="";
    strebgthEl.textContent="";

}

restartEl.addEventListener("click",restartThis)
buttonEl.addEventListener("click",generatePassword)
copyEl.addEventListener("click",copyPassword)
