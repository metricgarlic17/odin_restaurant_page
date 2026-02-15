function loadMenu() {
  const content = document.getElementById("content");

  const heading = document.createElement("h1");
  heading.textContent = "Menu";

  const item = document.createElement("p");
  item.textContent = "Garlic Parsta - $10";

  content.appendChild(heading);
  content.appendChild(item);
}

export default loadMenu;
