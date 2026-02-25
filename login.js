const USER = "admin";
const PASS = "1234";

function login(){

let u = document.getElementById("username").value;
let p = document.getElementById("password").value;

if(u === USER && p === PASS){

localStorage.setItem("adminLogin", "true");

window.location.href = "admin.html";

}else{

document.getElementById("msg").innerText = "Wrong login";

}

}