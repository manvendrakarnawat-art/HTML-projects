// function pm() {
//     let a = document.getElementById("pla");
//     let b = a.value
//     document.getElementById("pera").innerHTML = b
// localStorage.setItem("b",)
    

//     let data = document.getElementById("tex");
//     let c = data.value
//     document.getElementById("box2").innerHTML = c



//     let d = document.getElementById("inp")
//     let e = d.value;
//     document.getElementById("kp").innerHTML = e



//     let f = document.getElementById("marg");
//     let g = f.value;
//     document.getElementById("ft").innerHTML = g


//     let h = document.getElementById("put")
//     let i = h.value;
//     document.getElementById("ty").innerHTML = i
//     localStorage.setItem("name","Manvendra")

// }

//  Save data in localstorage with Object and JSON

// let userdata ={
// "NAME":"Manvendra",
// "class":"5th",
// "Roll" : "67"
// }
//  localStorage.setItem(userdata);
// console.log(userdata)

function hy(){
    let a = document.getElementById("nam").value;
    let b= document.getElementById("last").value;
    let c = document.getElementById("str").value;
    let d = document.getElementById("line2").value;
    let e = document.getElementById("cit").value;
    let f = document.getElementById("stat").value;
let g = document.getElementById("pc").value;
let h = document.getElementById("desh").value;



let men = {
    "nam":a,
    "last":b,
    "str":c,
    "line2":d,
    "cit":e,
    "stat":f,
    "pc":g,
    "desh":h,
}

let dm = JSON.parse(localStorage.getItem("allusers"))||[];
dm.push(men);
localStorage.setItem("allusers",JSON.stringify(dm));





}

