function login(){

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

fetch("http://localhost:3000/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
})
.then(res=>res.json())
.then(data=>{

if(data.success){

localStorage.setItem("user", JSON.stringify(data.user));

window.location="dashboard.html";

}else{
alert("Invalid login");
}

});

}

function register(){

const role=document.getElementById("role").value;
const name=document.getElementById("name").value;
const year=document.getElementById("year").value;
const branch=document.getElementById("branch").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

fetch("http://localhost:3000/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
role,
name,
year,
branch,
email,
password
})
})
.then(res=>res.text())
.then(data=>{
alert("Account Created Successfully");
window.location="dashboard.html";
});

}

function upload(){

const title=document.getElementById("title").value;
const file=document.getElementById("file").files[0];

let formData=new FormData();

formData.append("title",title);
formData.append("file",file);

fetch("http://localhost:3000/upload",{
method:"POST",
body:formData
})
.then(res=>res.text())
.then(data=>{
alert(data);
});
}

function loadDocs(){

fetch("http://localhost:3000/documents")
.then(res=>res.json())
.then(data=>{

let list=document.getElementById("documents");

data.forEach(doc=>{
let li=document.createElement("li");

li.innerHTML=doc.title;

list.appendChild(li);

});

});
}

if(document.getElementById("documents")){
loadDocs();
}
const user = JSON.parse(localStorage.getItem("user"));

if(user && document.getElementById("greeting")){
document.getElementById("greeting").innerText =
"Welcome, " + user.name + " 👋";
}
function loadDocs(){

fetch("http://localhost:3000/documents")

.then(res=>res.json())

.then(data=>{

const container=document.getElementById("documents");

if(!container) return;

container.innerHTML="";

data.forEach(doc=>{

let card=document.createElement("div");

card.className="note-card";

card.innerHTML=`

<h3>${doc.title}</h3>

<p>Uploaded by: ${doc.uploaded_by}</p>

<a href="/uploads/${doc.filename}" target="_blank">View</a>

`;

container.appendChild(card);

});

});

}
loadDocs();
