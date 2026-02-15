export default function loadHome() {
  const content = document.getElementById("content");

  const page = document.createElement("div");
  page.className = "page";

  const hero = document.createElement("section");
  hero.className = "card hero";
  hero.innerHTML = `
    <div class="kicker">Seasonal kitchen</div>
    <h1 class="hero__title">Dinner that feels calm — and tastes loud.</h1>
    <p>
      Garlic Palace is a small, modern restaurant focused on fresh ingredients,
      simple plates, and warm service. No clutter. Just good food.
    </p>
    <div class="pills">
      <div class="pill">Walk-ins welcome</div>
      <div class="pill">House-made pasta</div>
      <div class="pill">Local vegetables</div>
      <div class="pill">Soft jazz energy</div>
    </div>
  `;

  const split = document.createElement("div");
  split.className = "split";

  const left = document.createElement("section");
  left.className = "card";
  left.innerHTML = `
    <div class="card__body">
      <div class="kicker">Our promise</div>
      <h2>Simple menu, serious flavor.</h2>
      <p>
        We cook with a “less but better” mindset: clean sauces, careful seasoning,
        and ingredients you can taste.
      </p>
      <p class="footer-note" style="margin-top:12px;">
        Open daily: <strong>11:30–22:00</strong> • Last order: <strong>21:30</strong>
      </p>
    </div>
  `;

  const right = document.createElement("section");
  right.className = "card";
  right.innerHTML = `
    <div class="card__body">
      <div class="kicker">Today’s highlights</div>
      <h2>Chef’s picks</h2>
      <p>• Brown butter garlic noodles with lemon zest</p>
      <p>• Charred broccoli with chili crunch</p>
      <p>• Vanilla bean panna cotta</p>
      <p class="footer-note" style="margin-top:12px;">
        Tip: check the Menu tab for prices and full list.
      </p>
    </div>
  `;

  split.append(left, right);
  page.append(hero, split);
  content.appendChild(page);
}
