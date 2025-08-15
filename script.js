const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
const countLabel = document.getElementById("countLabel");
const stepSelect = document.getElementById("step");

let count = parseInt(localStorage.getItem("count")) || 0;
updateDisplay();

function updateDisplay() {
    countLabel.textContent = count;

    
    if (count > 0) {
        countLabel.style.color = "lightgreen";
    } else if (count < 0) {
        countLabel.style.color = "salmon";
    } else {
        countLabel.style.color = "white";
    }

    
    countLabel.style.transform = "scale(1.2)";
    setTimeout(() => countLabel.style.transform = "scale(1)", 150);

    
    localStorage.setItem("count", count);
}


decreaseBtn.onclick = () => {
    count -= parseInt(stepSelect.value);
    updateDisplay();
};

increaseBtn.onclick = () => {
    count += parseInt(stepSelect.value);
    updateDisplay();
};

resetBtn.onclick = () => {
    count = 0;
    updateDisplay();
};


document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
        count += parseInt(stepSelect.value);
    } else if (e.key === "ArrowDown") {
        count -= parseInt(stepSelect.value);
    } else if (e.key === " ") {
        count = 0;
    }
    updateDisplay();
});
