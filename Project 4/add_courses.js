function addcourse(){

let a = document.getElementById("ecc");
let b = document.getElementById("ecn")
let c = document.getElementById("ed")
let d = document.getElementById("ecd")




let arr = {
"ecc":a.value,
"ecn":b.value,
"ed":c.value,
"ecd":d.value,
}

if(!ecc || !ecn || !ed || !ecd){
    alert("Please fill the form completly")
}
else{
    
let fm =  JSON.parse(localStorage.getItem("allusers"))||[];

fm.push(arr)

localStorage.setItem("allusers",JSON.stringify(fm))

window.location.reload()
}



// let fm =  JSON.parse(localStorage.getItem("allusers"))||[];

// fm.push(arr)

// localStorage.setItem("allusers",JSON.stringify(fm))





}

