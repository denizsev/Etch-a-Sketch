// Create a webpage with a 16x16 grid of square divs.

const body = document.querySelector("body");
const container = document.getElementById("container");


function createSquareDiv (e) {
    const square = document.createElement("div");
    square.classList.add("square");
    container.appendChild(square);
}

// 16x16 square div olusturma

for (let i = 0; i<256; i++)  {
    createSquareDiv();
}

