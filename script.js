const display = document.getElementById("display");

function appendToDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value.replace(/×/g, "*");
    let result = eval(expression);
    display.value = Number.isInteger(result) ? result : result.toFixed(4);
  } catch (error) {
    display.value = "Error";
    setTimeout(clearDisplay, 1500);
  }
}

function calculateSquare() {
  try {
    let num = parseFloat(display.value);
    if (!isNaN(num)) {
      display.value = num * num;
    } else {
      display.value = "Invalid";
    }
  } catch {
    display.value = "Error";
  }
}

function calculateCube() {
  try {
    let num = parseFloat(display.value);
    if (!isNaN(num)) {
      display.value = num * num * num;
    } else {
      display.value = "Invalid";
    }
  } catch {
    display.value = "Error";
  }
}

document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || e.key === ".") {
    appendToDisplay(e.key);
  } else if (e.key === "+" || e.key === "-") {
    appendToDisplay(e.key);
  } else if (e.key === "*" || e.key === "/") {
    appendToDisplay(e.key === "*" ? "*" : "/");
  } else if (e.key === "Enter" || e.key === "=") {
    calculate();
  } else if (e.key === "Escape" || e.key.toLowerCase() === "c") {
    clearDisplay();
  } else if (e.key === "Backspace") {
    deleteLast();
  }
});

document.querySelector(".scroll-top").addEventListener("click", function (e) {
  e.preventDefault();
  document.querySelector("#header").scrollIntoView({
    behavior: "smooth",
  });
});
