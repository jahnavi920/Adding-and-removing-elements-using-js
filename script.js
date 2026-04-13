var container = document.querySelector("#container")
var btn = document.querySelector("#btn")

var count = 1   // start from 1

btn.addEventListener("click", () => {
    let btnob = document.createElement("button")

    btnob.textContent = "Button - " + count

    btnob.addEventListener("click", () => {
        btnob.remove()
    })

    container.appendChild(btnob)

    count++   
})