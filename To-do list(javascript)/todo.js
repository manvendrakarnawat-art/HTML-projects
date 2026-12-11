
function gem() {
  let tit = document.getElementById("title").value;
  let des = document.getElementById("description").value;

  let sem = {
    "title": tit,
    "description": des,
  }

  if (!tit || !des) {
    alert("fill the form")
  }
  else {
    let data = JSON.parse(localStorage.getItem("Alllist")) || [];
    data.push(sem);

    localStorage.setItem("Alllist", JSON.stringify(data));

    window.location.reload()

  }


}


let data = JSON.parse(localStorage.getItem("Alllist")) || [];
data.map((tas) => {


  let all_tasks = document.getElementById("all_tasks")

  let dabba1 = document.createElement("div");
  dabba1.id = "dabba1"


  let duo = document.createElement("div");
  duo.id = "duo"
  let title = document.createElement("p")
  title.innerHTML = tas.title;
  title.id = "tit"

  let description = document.createElement("p")
  description.innerHTML = tas.description;
  description.id = "desc"


  let duo2 = document.createElement("div")
  duo2.id = "duo2"

  let btn = document.createElement("button");
  btn.addEventListener("click", () => win(tas))
  btn.innerHTML = "Completed"
  btn.id = "btna"

  let btn2 = document.createElement("button");
  btn2.innerHTML = "🗑️"
  btn2.id = "btna"
  btn2.addEventListener("click", () => delet(tas))


  all_tasks.appendChild(dabba1)
  dabba1.appendChild(duo)
  dabba1.appendChild(duo2)
  duo.appendChild(title)
  duo.appendChild(description)
  duo2.appendChild(btn)
  duo2.appendChild(btn2)




})
update()
let delet = (dltitem) => {

  let and = data.filter(tas => tas.title != dltitem.title);
  localStorage.setItem("Alllist", JSON.stringify(and))
  window.location.reload()
}

let win = (complet) => {
  let and = data.filter(tas => tas.title != complet.title)
  localStorage.setItem("Alllist", JSON.stringify(and));



  let comptask = JSON.parse(localStorage.getItem("Completedtask")) || [];
  comptask.push(complet);
  localStorage.setItem("Completedtask", JSON.stringify(comptask))

  window.location.reload()

}



let Completedtasks = JSON.parse(localStorage.getItem("Completedtask")) || [];
let numberofcmptask = Completedtasks.length
document.getElementById("countcmp").innerHTML = numberofcmptask
Completedtasks.map((kaam) => {

  let Completedtasks = JSON.parse(localStorage.getItem("Completedtask")) || [];

  let complat = document.getElementById("complat")

  let dabba1 = document.createElement("div");
  dabba1.id = "baksa1"


  let duo = document.createElement("div");
  duo.id = "do"
  let title = document.createElement("p")
  title.innerHTML = kaam.title;
  title.id = "heading"

  let description = document.createElement("p")
  description.innerHTML = kaam.description;
  description.id = "about"


  let duo2 = document.createElement("div")
  duo2.id = "do2"



  let btn2 = document.createElement("button");
  btn2.innerHTML = "🗑️"
  btn2.id = "khatka"
  btn2.addEventListener("click", () => deltas(kaam))



  complat.appendChild(dabba1)
  dabba1.appendChild(duo)
  dabba1.appendChild(duo2)
  duo.appendChild(title)
  duo.appendChild(description)
  duo2.appendChild(btn2)



})

let deltas = (khatam) => {
  let and = Completedtasks.filter(kaam => kaam.title != khatam.title);
  localStorage.setItem("Completedtask", JSON.stringify(and))
  window.location.reload()
}






function update() {
  let data = JSON.parse(localStorage.getItem("Alllist")) || [];
  let completedData = JSON.parse(localStorage.getItem("Completedtask")) || [];

  document.getElementById("pending_tasks").innerHTML = data.length;
  document.getElementById("countcmp").innerHTML = completedData.length;
  document.getElementById("total_tasks").innerHTML = data.length + completedData.length;

  let allTasksContainer = document.getElementById("all_tasks");
  if (data.length === 0) {
    allTasksContainer.style.display = "none";
  } else {
    allTasksContainer.style.display = "block";
  }
}














