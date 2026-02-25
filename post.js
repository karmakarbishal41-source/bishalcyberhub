const index = localStorage.getItem("currentPost");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

if(posts[index]){

document.getElementById("title").innerHTML = posts[index].title;
document.getElementById("content").innerHTML = posts[index].content;

}