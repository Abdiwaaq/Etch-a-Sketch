const container = document.querySelector(".container");
const button = document.createElement("button");
const body = document.querySelector("body");
let num = 16;
let opa = 0;
button.classList.add("btn");
body.prepend(button);
button.addEventListener("click", () => {num = parseInt(prompt("Enter number of squares per row you want", 16));
    if (num < 1 || num > 100 || !Number.isInteger(num)) {
        alert(" Invalid Entry. Please enter a whole number between 1 and 100.");
        return;
    }
    container.querySelectorAll(".square").forEach(square => {
    square.remove();
});
    createGrid();
});

button.textContent="click to enter number of squares you want";

function createGrid(){
    for(let i=1;i<=num;i++){
        for(let j = 1;j<=num;j++){
            const square = document.createElement("div");
            square.classList.add("square");
            square.setAttribute("style", ` width: calc(960px/${num}); height: calc(960px/${num}); `)
            square.addEventListener("mouseenter", () =>{
            square.style.backgroundColor = `rgb(${backgroundClr()})`});
            container.appendChild(square);
        }
    }
    
}

function backgroundClr(){
    let r = Math.floor(Math.random()*255);
    let g = Math.floor(Math.random()*255);
    let b = Math.floor(Math.random()*255);
    return `${r}, ${g}, ${b}`;

}
createGrid();