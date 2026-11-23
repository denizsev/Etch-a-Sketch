// Etch-a-Sketch: a grid of square divs that get painted when the pointer passes over them.

const container = document.getElementById("container");
const sizeInput = document.getElementById("size");
const sizeLabel = document.getElementById("sizeLabel");
const clearButton = document.getElementById("clear");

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

createGrid(16);
