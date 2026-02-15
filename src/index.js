import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContent from "./contact.js";
import "./style.css";

const content = document.getElementById("content");

function clearContent() {
  content.innerHTML = "";
}

document.getElementById("homeBtn").addEventListener("click", () => {
  clearContent();
  loadHome();
});

document.getElementById("menuBtn").addEventListener("click", () => {
  clearContent();
  loadMenu();
});

document.getElementById("contactBtn").addEventListener("click", () => {
  clearContent();
  loadContent();
});

loadHome(); // default page loading
