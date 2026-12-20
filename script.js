// Full-screen viewer for every design on the page.
const viewer = document.getElementById("viewer");
const big = viewer.querySelector("img");
const caption = viewer.querySelector("p");
const items = [...document.querySelectorAll(".sheet button")];
let current = 0;

function show(i) {
  current = (i + items.length) % items.length;
  const img = items[current].querySelector("img");
  const text = items[current].parentElement.querySelector("figcaption");
  big.src = img.src;
  big.alt = img.alt;
  caption.textContent = text ? text.textContent : img.alt;
}

items.forEach((button, i) => button.addEventListener("click", () => { show(i); viewer.showModal(); }));
viewer.addEventListener("click", (e) => {
  if (e.target.dataset.go) show(current + Number(e.target.dataset.go));
  else if ("close" in e.target.dataset) viewer.close();
});
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") show(current + 1);
  if (e.key === "ArrowLeft") show(current - 1);
});
