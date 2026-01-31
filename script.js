let form = document.getElementById("formOpinion");

const URL = "http://localhost:4000"


let hayID = null;


form.addEventListener("submit", SaveIdeas);
document.addEventListener("DOMContentLoaded", loadOpinion )


async function SaveIdeas(e){
    e.preventDefault();


    let nombre = document.getElementById("nombre").value.trim();
    let descripcion = document.getElementById("opinion").value.trim();


    let opinion = { 
        nombre,
        descripcion,
    }


    if (hayID) {

        await fetch(`${URL}/opiniones/${hayID}`,{
        method : "PATCH",
         headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(opinion)

    })
    }
    else{
        await fetch(`${URL}/opiniones`,{
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify(opinion),
        });
    }
    
    
        
    
    form.reset();
    loadOpinion();
}

async function loadOpinion() {


    let res = await fetch(`${URL}/opiniones`);
    let data = await res.json();


    let Content = document.getElementById("opinionesContainer");

    Content.innerHTML= "";

    data.forEach(op => { 
        
        Content.innerHTML += `
        <div class="opinion-card">
        <h3>${op.nombre}</h3>
        <p>${op.descripcion}</p>
        <div class="opinion-actions">
          <button class="btn-edit"onclick="editOpion('${op.id}')">Editar</button>
          <button class="btn-delete" onclick="deleteOPinio('${op.id}')">Eliminar</button>
        </div>        
        `
    });
}


async function deleteOPinio(id) {

    await fetch(`${URL}/opiniones/${id}`,{
        method : "DELETE",
        headers : {
            "Content-Type" : "application/json"
        }
    })
    
}


async function editOpion(id) {

    

    let res = await fetch(`${URL}/opiniones/${id}`)
    let data = await res.json();

    document.getElementById("nombre").value = data.nombre;
    document.getElementById("opinion").value = data.descripcion;
    console.log(data)
    
    hayID = id;

    

    
}
console.log(hayID);