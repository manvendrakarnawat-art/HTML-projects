let a = JSON.parse(localStorage.getItem("addstudents"));

a.map((data)=>{
 let row =   document.createElement("tr")
 row.id="row"
 let f = document.getElementById("tabl");
f.appendChild(row)


let data1 =  document.createElement("td");
data1.id="data1"
 data1.innerHTML=data.fullname;
 row.appendChild(data1)

let data2 = document.createElement("td");
data2.id="data2"
data2.innerHTML=data.email
row.appendChild(data2)

let data3 = document.createElement("td")
data3.id="data3"
data3.innerHTML=data.mb
row.appendChild(data3)



})