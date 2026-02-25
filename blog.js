let posts = JSON.parse(localStorage.getItem("posts")) || [];

let container = document.getElementById("postsContainer");

function loadPosts(){

container.innerHTML = "";

posts.forEach((post, index)=>{

container.innerHTML += `
<div>

<h2>${post.title}</h2>

<p>${post.content.substring(0,80)}...</p>

<button onclick="openPost(${index})">Read</button>

</div>
`;

});

}

function openPost(index){

localStorage.setItem("currentPost", index);

location.href = "post.html";

}

loadPosts();