export default function loadContact() {
  const content = document.getElementById("content");

  const page = document.createElement("div");
  page.className = "page";

  const card = document.createElement("section");
  card.className = "card";
  card.innerHTML = `
    <div class="card__body">
      <div class="kicker">Contact</div>
      <h1 style="margin-top:8px;">Come say hi.</h1>
      <p>Reservations are optional. Walk-ins are always welcome.</p>
    </div>

    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Address</div>
      </div>
      <p>12 Basil Street, Downtown</p>
    </div>

    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Hours</div>
      </div>
      <p>Daily 11:30–22:00 (Last order 21:30)</p>
    </div>

    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Phone</div>
      </div>
      <p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
    </div>

    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Email</div>
      </div>
      <p><a href="mailto:hello@garlicpalace.example">hello@garlicpalace.example</a></p>
    </div>
  `;

  page.appendChild(card);
  content.appendChild(page);
}
