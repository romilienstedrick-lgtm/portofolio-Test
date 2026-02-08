const questionContainer = document.querySelector(".click-event");
const bnt1 = document.querySelector("#btn-1");
const bnt2 = document.getElementById("btn-2");
const response = document.querySelector("p");

// click event
questionContainer.addEventListener("click", () => {
  questionContainer.classList.toggle("question-clicked");
});

bnt1.addEventListener("click", () => {
  response.classList.add("show-response");
  response.style.background = "green";
});

bnt2.addEventListener("click", () => {
  response.classList.add("show-response");
  response.style.background = "red";
});

//---------------------------------------------------------------
// mousse event

const mousemove = document.querySelector(".mousemove");
window.addEventListener("mousemove", (e) => {
  mousemove.style.left = e.pageX + "px";
  mousemove.style.top = e.pageY + "px";
});

window.addEventListener("mousedown", (e) => {
  mousemove.style.transform = "scale(2) translate(-25%, 25%)";
});

window.addEventListener("mouseup", (e) => {
  mousemove.style.transform = "scale(1) translate(-50%, 50%)";
  mousemove.style.border = "2px solid teal";
});

questionContainer.addEventListener("mouseenter", () => {
  questionContainer.style.background = "rgba(0, 0, 0, 0.6)";
});

questionContainer.addEventListener("mouseout", () => {
  questionContainer.style.background = "pink";
});

response.addEventListener("mouseover", () => {
  response.style.transform = "rotate(2deg)";
});

// -------------------------------------------------------------------------
// keyPress event

const keypressContainer = document.querySelector(".keypress");
const key = document.getElementById("key");

document.addEventListener("keypress", () => {
  console.log("Yes");
});
