setInterval(() => {
    document.getElementById("sup").innerText =
    Math.floor(Math.random()*100) + "%";

    document.getElementById("inf").innerText =
    Math.floor(Math.random()*100) + "%";
}, 2000);