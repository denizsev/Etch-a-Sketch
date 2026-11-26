// Etch-a-Sketch: a grid of square divs that get painted when the pointer passes over them.

const container = document.getElementById("container");
const sizeInput = document.getElementById("size");
const sizeLabel = document.getElementById("sizeLabel");
const clearButton = document.getElementById("clear");
const hint = document.getElementById("hint");
let userHasDrawn = false;

const MIN_SIZE = 1;
const MAX_SIZE = 100;

function clampSize(value) {
    const n = Math.round(Number(value));
    if (Number.isNaN(n)) return 16;
    return Math.min(MAX_SIZE, Math.max(MIN_SIZE, n));
}

function currentMode() {
    return document.querySelector('input[name="mode"]:checked').value;
}

function randomColor() {
    const hue = Math.floor(Math.random() * 360);
    return `hsl(${hue}, 80%, 55%)`;
}

function hideHint() {
    if (!userHasDrawn) {
        userHasDrawn = true;
        hint.classList.add("is-hidden");
    }
}

function paint(square) {
    const mode = currentMode();

    if (mode === "black") {
        square.style.backgroundColor = "#222";
        square.dataset.shade = "10";
    } else if (mode === "rainbow") {
        square.style.backgroundColor = randomColor();
        square.dataset.shade = "10";
    } else {
        // every pass makes the square 10% darker
        const shade = Math.min(10, Number(square.dataset.shade || 0) + 1);
        square.dataset.shade = String(shade);
        square.style.backgroundColor = `rgba(0, 0, 0, ${shade / 10})`;
    }
}

function createGrid(size) {
    size = clampSize(size);
    container.replaceChildren(); // remove the old squares before drawing a new grid
    container.style.setProperty("--size", size);

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        fragment.appendChild(square);
    }
    container.appendChild(fragment);

    sizeLabel.textContent = `${size} × ${size}`;
}

// Mouse: paint on hover. Touch/pen: paint while the finger moves across the grid.
container.addEventListener("pointerover", (event) => {
    if (event.pointerType === "mouse" && event.target.classList.contains("square")) {
        hideHint();
        paint(event.target);
    }
});

container.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse") {
        container.setPointerCapture(event.pointerId);
    }
});

container.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse") return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    if (target && target.classList.contains("square")) {
        hideHint();
        paint(target);
    }
});

sizeInput.addEventListener("input", () => {
    sizeLabel.textContent = `${sizeInput.value} × ${sizeInput.value}`;
});
sizeInput.addEventListener("change", () => createGrid(sizeInput.value));

clearButton.addEventListener("click", () => {
    container.classList.add("shake");
    setTimeout(() => container.classList.remove("shake"), 400);
    createGrid(sizeInput.value);
});

// A short demo stroke on first load, like the line a new toy comes with.
// It is drawn square by square so the page does not open on an empty screen.
function demoStroke() {
    const size = 16;
    const path = [];
    for (let x = 2; x <= 13; x++) path.push([x, 4]);
    for (let y = 5; y <= 11; y++) path.push([13, y]);
    for (let x = 12; x >= 5; x--) path.push([x, 11]);
    for (let y = 10; y >= 7; y--) path.push([5, y]);
    for (let x = 6; x <= 10; x++) path.push([x, 7]);

    const squares = container.querySelectorAll(".square");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    path.forEach(([x, y], i) => {
        const draw = () => {
            if (userHasDrawn) return; // stop the demo as soon as the user starts
            const square = squares[y * size + x];
            square.style.backgroundColor = "#222";
            square.dataset.shade = "10";
        };
        if (reduceMotion) draw();
        else setTimeout(draw, 400 + i * 45);
    });
}

createGrid(16);
demoStroke();
