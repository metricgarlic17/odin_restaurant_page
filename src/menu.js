export default function loadMenu() {
  const content = document.getElementById("content");

  const page = document.createElement("div");
  page.className = "page";

  const top = document.createElement("section");
  top.className = "card";
  top.innerHTML = `
    <div class="card__body">
      <div class="kicker">Menu</div>
      <h1 style="margin-top:8px;">Small list. Big comfort.</h1>
      <p>All items are made fresh. Some dishes may sell out.</p>
    </div>
  `;

  const grid = document.createElement("div");
  grid.className = "grid-2";

  const mains = document.createElement("section");
  mains.className = "card";
  mains.innerHTML = `
    <div class="card__body">
      <div class="kicker">Mains</div>
      <h2>House favorites</h2>
    </div>
    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Garlic Butter Noodles</div>
        <div class="menu-item__price">$12</div>
      </div>
      <p>Brown butter, lemon, parsley, toasted crumbs.</p>
    </div>
    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Roasted Chicken Plate</div>
        <div class="menu-item__price">$16</div>
      </div>
      <p>Crispy skin, herb jus, seasonal greens.</p>
    </div>
    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Miso Mushroom Rice</div>
        <div class="menu-item__price">$14</div>
      </div>
      <p>Umami mushrooms, miso glaze, scallions.</p>
    </div>
  `;

  const sidesDessert = document.createElement("section");
  sidesDessert.className = "card";
  sidesDessert.innerHTML = `
    <div class="card__body">
      <div class="kicker">Sides & Dessert</div>
      <h2>Shareable extras</h2>
    </div>
    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Charred Broccoli</div>
        <div class="menu-item__price">$7</div>
      </div>
      <p>Garlic, chili crunch, sesame.</p>
    </div>
    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Crisp Potatoes</div>
        <div class="menu-item__price">$6</div>
      </div>
      <p>Sea salt, rosemary, aioli.</p>
    </div>
    <div class="menu-item">
      <div class="menu-item__top">
        <div class="menu-item__name">Panna Cotta</div>
        <div class="menu-item__price">$6</div>
      </div>
      <p>Vanilla bean, berry drizzle.</p>
    </div>
  `;

  grid.append(mains, sidesDessert);

  const note = document.createElement("section");
  note.className = "card";
  note.innerHTML = `
    <div class="card__body">
      <div class="kicker">Drinks</div>
      <h2>Simple and fresh</h2>
      <p>House iced tea ($3) • Sparkling water ($3) • Espresso ($3)</p>
      <p class="footer-note" style="margin-top:12px;">
        Allergies? Tell us — we can adjust many dishes.
      </p>
    </div>
  `;

  page.append(top, grid, note);
  content.appendChild(page);
}
