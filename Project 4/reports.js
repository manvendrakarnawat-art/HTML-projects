let all = JSON.parse(localStorage.getItem("allusers"));


all.map((tidi) => {

    let dc = document.createElement("tr");
    dc.id="dc"

    let table = document.getElementById("ball");
    table.appendChild(dc)

    

    let a = document.createElement("td");
    a.innerHTML = tidi.ecc;
    a.id="ab"
    dc.appendChild(a)

    let b = document.createElement("td");
    b.innerHTML = tidi.ecn;
    b.id="bc"

    dc.appendChild(b)



})