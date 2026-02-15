import "./style.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const content = document.getElementById("content");

function clearContent() {
  content.innerHTML = "";
}

function setActive(buttonId) {
  const buttons = document.querySelectorAll("nav button");
  buttons.forEach((btn) => btn.classList.remove("active"));
  document.getElementById(buttonId).classList.add("active");
}

document.getElementById("homeBtn").addEventListener("click", () => {
  clearContent();
  setActive("homeBtn");
  loadHome();
});

document.getElementById("menuBtn").addEventListener("click", () => {
  clearContent();
  setActive("menuBtn");
  loadMenu();
});

document.getElementById("contactBtn").addEventListener("click", () => {
  clearContent();
  setActive("contactBtn");
  loadContact();
});

// default load
setActive("homeBtn");
loadHome();
