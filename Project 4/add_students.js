let a = localStorage.getItem("allusers");
let b = JSON.parse(a);

// console.log(b)

b.map((data)=>{
let item = data.ecn;

 let get = document.getElementById("sel");
 let opt =  document.createElement("option");

 opt.innerHTML = item
 get.appendChild(opt);

})



function tap(){
let name =  document.getElementById("fullname").value;
let email =  document.getElementById("email").value;
let mobile = document.getElementById("mb").value;
let dateofbirth = document.getElementById("dob").value;
let options = document.getElementById("opts").value;
let address = document.getElementById("address").value;
let select = document.getElementById("sel").value;
let startdate = document.getElementById("dat").value;
let enddate = document.getElementById("end").value;


 let sem = {
     "fullname":name,
     "email":email,
     "mb":mobile,
     "dob":dateofbirth,
     "opts":options,
     "address":address,
     "sel":select,
     "dat":startdate,
     "end":enddate,
 }

let og =  JSON.parse(localStorage.getItem("addstudents"))||[];
og.push(sem)
localStorage.setItem("addstudents",JSON.stringify(og))

}
