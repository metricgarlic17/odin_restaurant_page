function loadHome() {
  const content = document.getElementById("content");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Garlic Palace";

  const paragraph = document.createElement("p");
  paragraph.textContent = "The best food in town";

  content.appendChild(heading);
  content.appendChild(paragraph);
}

export default loadHome;
