alert('hello js')
document.body.style.margin = "0";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.background = "#222";
document.body.style.fontFamily = "Arial";

// Create calculator container
const calc = document.createElement("div");
calc.style.background = "#333";
calc.style.padding = "20px";
calc.style.borderRadius = "10px";
calc.style.boxShadow = "0 0 20px rgba(0,0,0,0.5)";
document.body.appendChild(calc);

// Display
const display = document.createElement("input");
display.type = "text";
display.disabled = true;
display.style.width = "100%";
display.style.height = "50px";
display.style.marginBottom = "10px";
display.style.fontSize = "20px";
display.style.textAlign = "right";
display.style.padding = "10px";
calc.appendChild(display);

// Buttons layout
const buttons = [
  "7","8","9","/",
  "4","5","6","*",
  "1","2","3","-",
  "0",".","=","+",
  "C"
];

// Button container
const btnContainer = document.createElement("div");
btnContainer.style.display = "grid";
btnContainer.style.gridTemplateColumns = "repeat(4, 60px)";
btnContainer.style.gap = "10px";
calc.appendChild(btnContainer);

// Button click logic
buttons.forEach(text => {
  const btn = document.createElement("button");
  btn.innerText = text;
  btn.style.height = "50px";
  btn.style.fontSize = "18px";
  btn.style.border = "none";
  btn.style.borderRadius = "5px";
  btn.style.cursor = "pointer";
  btn.style.background = "#555";
  btn.style.color = "#fff";

  btn.onclick = () => {
    if (text === "C") {
      display.value = "";
    } else if (text === "=") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } else {
      display.value += text;
    }
  };

  btnContainer.appendChild(btn);
});