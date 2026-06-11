// Create a webpage with a 16x16 grid of square divs.

const body = document.querySelector("body");
const container = document.getElementById("container");

//crateing button 

const button = document.createElement("button");
button.classList.add("btn");
body.appendChild(button);
button.textContent = "Click Me!"



// kac grid olsun sorusu

button.addEventListener("click", () => {
    var n = Number(prompt("kac a kac olsun"));
    if (n > 100) {
        n = 100;
    } else if (n < 1) {
        n = 1;
    } else {
        for (let i = 0; i < n * n; i++) {
            createSquareDiv();
        }
    }
});


function createSquareDiv(e) {
    const square = document.createElement("div");
    square.classList.add("square");
    container.appendChild(square);
    square.addEventListener("mouseover", () => {

        square.classList.add("painted");

    });
}

// 16x16 square div olusturma








