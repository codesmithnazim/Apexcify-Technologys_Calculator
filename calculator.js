// let buttons=document.querySelectorAll(".button , .ctrl")
// buttons=Array.from(buttons)
document.querySelectorAll(".button , .ctrl").forEach(button => {
    button.addEventListener("click", e => {

    let display = document.querySelector(".display")
    if (e.target.innerText == "RESET") {
        display.innerText = 0
    }
    else if (e.target.innerText == "DEL") {
        display.innerText = display.innerText.slice(0, -1)
    }
    else if (e.target.innerText == "=") {
        display.innerText = eval(display.innerText)
    }
    else {
        if (display.innerText == "0") {
            display.innerText = ""
        }
        let already_present = display.innerText
        display.innerText = already_present + e.target.innerText
    }

})
})





// if(e.target.innerText-1>=0){
//     display.innerHTML=already_present+e.target.innerText
// }    else if(e.target.innerText=="C"){
//     display.innerHTML=""
// }    else if(e.target.innerText=="="){
//     display.innerHTML=eval(already_present)
// }