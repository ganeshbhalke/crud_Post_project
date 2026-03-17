const cl = console.log;

const postForm = document.getElementById('postForm')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const postContainer = document.getElementById('postContainer')
const spinner = document.getElementById('spinner')

function snakBar(msg, icon){
Swal.fire({
text: msg,
icon: icon,
timer:1500
})
}

let Base_URL="https://crud--post-project-default-rtdb.firebaseio.com/"
let POST_URL=`${Base_URL}/post.json`   

// ================= FETCH =================
fetchBlogs()

function fetchBlogs(){

spinner.classList.remove("d-none")

let xhr=new XMLHttpRequest()

xhr.open("GET",POST_URL,true)

xhr.send()

xhr.onload=function(){

if(xhr.status>=200 && xhr.status<300){

let data=JSON.parse(xhr.response)

cl(data)

let result=""

for(let key in data){

result+=`
<div class="col-md-4 mb-4" id="${key}">

<div class="card h-100">

<div class="card-header">
<h3>${data[key].title}</h3>
</div>

<div class="card-body">
<p>${data[key].body}</p>
</div>

<div class="card-footer d-flex justify-content-between">

<button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>

<button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>

</div>

</div>

</div>
`
}

postContainer.innerHTML=result

spinner.classList.add("d-none")

}

}

}


// ================= CREATE =================

function onSubEve(eve){
eve.preventDefault()

if(title.value.trim()==="" || body.value.trim()===""){
snakBar("somthing went wrong","warning")
return
}

let POST_OBJ={
title:title.value,
body:body.value,
userId:userId.value
}

let xhr=new XMLHttpRequest()

xhr.open("POST",POST_URL,true)

xhr.send(JSON.stringify(POST_OBJ))

xhr.onload=function(){

if(xhr.status>=200 && xhr.status<300){

let res=JSON.parse(xhr.response)

let col=document.createElement("div")

col.className="col-md-4 mb-4"

col.id=res.name

col.innerHTML=`
<div class="card h-100">

<div class="card-header">
<h3>${POST_OBJ.title}</h3>
</div>

<div class="card-body">
<p>${POST_OBJ.body}</p>
</div>

<div class="card-footer d-flex justify-content-between">

<button class="btn btn-primary btn-sm" onclick="onEdit(this)">EDIT</button>

<button class="btn btn-danger btn-sm" onclick="onRemove(this)">REMOVE</button>

</div>

</div>
`

postContainer.prepend(col)

snakBar("Post Created Successfully","success")

postForm.reset()

}

}

}

postForm.addEventListener("submit",onSubEve)


