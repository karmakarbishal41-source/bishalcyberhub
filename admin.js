let posts = JSON.parse(localStorage.getItem("posts")) || [];

function addPost(){

let title = document.getElementById("title").value;
let content = document.getElementById("content").value;

posts.push({title, content});

localStorage.setItem("posts", JSON.stringify(posts));

alert("Post Published");

}

function logout(){

localStorage.removeItem("adminLogin");

location.href = "login.html";

}