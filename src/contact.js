function loadContent() {
  const content = document.getElementById("content");

  const heading = document.createElement("h1");
  heading.textContent = "Contact Us";

  const phone = document.createElement("p");
  phone.textContent = "Phone : 123-456-7890";

  content.appendChild(heading);
  content.appendChild(phone);
}

export default loadContent;
