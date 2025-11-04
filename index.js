

let button1 = document.getElementById("btn1");
let button2 = document.getElementById("btn2");
let button3 = document.getElementById("btn3");
let button4 = document.getElementById("btn4");
let raid = document.getElementById("inputid")


button1.addEventListener("click", () => {
    document.getElementById("btn1").style.backgroundColor = "red"
})
button1.addEventListener("mouseenter", () => {
    document.getElementById("imp1").innerHTML = "<h3>BUY3 AND GET@3</h3>"
})
button1.addEventListener("mouseleave", () => {
    document.getElementById("imp1").innerHTML = "<h3>YOU ONLY OFFERING</h3>"
})

//--------BUtton2--//

button2.addEventListener("click", () => {
    document.getElementById("btn2").style.backgroundColor = "red"
})
button2.addEventListener("mouseenter", () => {
    document.getElementById("imp2").innerHTML = "<h3>BUY3 AND GET@3</h3>"
})
button2.addEventListener("mouseleave", () => {
    document.getElementById("imp2").innerHTML = "<h3>YOU ONLY OFFERING</h3>"
})

button3.addEventListener("click", () => {
    document.getElementById("btn3").style.backgroundColor = "red"
})
button3.addEventListener("mouseenter", () => {
    document.getElementById("imp3").innerHTML = "<h3>BUY3 AND GET@3</h3>"
})
button3.addEventListener("mouseleave", () => {
    document.getElementById("imp3").innerHTML = "<h3>YOU ONLY OFFERING</h3>"
})

button4.addEventListener("click", () => {
    document.getElementById("btn4").style.backgroundColor = "red"
})
button4.addEventListener("mouseenter", () => {
    document.getElementById("imp4").innerHTML = "<h3>BUY3 AND GET@3</h3>"
})
button4.addEventListener("mouseleave", () => {
    document.getElementById("imp4").innerHTML = "<h3>YOU ONLY OFFERING</h3>"
})

raid.addEventListener("click", () => {
    document.getElementById("dis").innerText = "i give extra 20%"
})
raid.addEventListener("dblclick", () => {
    document.getElementById('dis').innerText = "I GIVE ON 10%"
})

raid.addEventListener("mouseenter", () => {
    document.getElementById("dis").style.alert("are your sure")
})