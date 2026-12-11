 let myusers =  JSON.parse( localStorage.getItem("allusers") )

 myusers.map((data)=>{
  let row =  document.createElement("tr")

  let data1 = document.createElement("td")
  data1.innerHTML = data.nam;
  let data2 = document.createElement("td")
  data2.innerHTML=data.last;
  let data3 = document.createElement("td")
  data3.innerHTML= data.str;
  let data4 = document.createElement("td")
  data4.innerHTML=data.line2;
  let data5 = document.createElement("td")
  data5.innerHTML=data.cit;
  let data6 = document.createElement("td")
  data6.innerHTML=data.stat;
  let data7=document.createElement("td")
data7.innerHTML=data.pc;
let data8=document.createElement("td")
data8.innerHTML=data.desh;

row.appendChild(data1)
row.appendChild(data2)
row.appendChild(data3)
row.appendChild(data4)
row.appendChild(data5)
row.appendChild(data6)
row.appendChild(data7)
row.appendChild(data8)


tab.appendChild(row)

 })



