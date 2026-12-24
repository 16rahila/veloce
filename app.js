const colors = {
  concrete: { name: "CONCRETE", code: "01" },
  stealth: { name: "STEALTH", code: "02" },
  signal: { name: "SIGNAL", code: "03" },
};
let currentColor = "concrete";
let currentSize = null;
let bag = [];
let toastTimer;
const drawer = document.querySelector("#drawer");
const backdrop = document.querySelector("#backdrop");

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}
function updateBag() {
  document.querySelector("#bagCount").textContent = bag.length;
  document.querySelector("#drawerCount").textContent = `(${bag.length})`;
  const contents = document.querySelector("#bagContents");
  contents.replaceChildren();
  if (!bag.length) {
    const empty = document.createElement("p");
    empty.className = "empty-bag";
    empty.textContent = "Your bag is empty. There are miles to be made.";
    contents.append(empty);
    return;
  }
  bag.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "bag-item";
    const image = document.createElement("img");
    image.src = "shoe.png";
    image.alt = "";
    if (item.color === "stealth")
      image.style.filter = "grayscale(1) brightness(.58) contrast(1.2)";
    if (item.color === "signal")
      image.style.filter =
        "sepia(.45) saturate(2.5) hue-rotate(320deg) brightness(.9)";
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = "VELOCE 01";
    const info = document.createElement("p");
    info.textContent = `${colors[item.color].name} / UK ${item.size} / ₹12,900`;
    details.append(title, info);
    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.textContent = "Remove";
    remove.setAttribute(
      "aria-label",
      `Remove ${colors[item.color].name} UK ${item.size} from bag`,
    );
    remove.addEventListener("click", () => {
      bag.splice(index, 1);
      updateBag();
    });
    row.append(image, details, remove);
    contents.append(row);
  });
}
function setDrawer(open) {
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  drawer.inert = !open;
  backdrop.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
  if (open) document.querySelector("#closeDrawer").focus();
  else document.querySelector("#bagButton").focus();
}
document.querySelectorAll(".swatch").forEach((button) =>
  button.addEventListener("click", () => {
    currentColor = button.dataset.color;
    document.querySelectorAll(".swatch").forEach((b) => {
      b.classList.toggle("selected", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    document.querySelector("#colorName").textContent =
      colors[currentColor].name;
    document.querySelector("#colorIndex").textContent =
      `${colors[currentColor].code} / 03`;
    document.querySelector("#visualCode").textContent =
      `CLR. ${colors[currentColor].code}`;
    document.querySelector("#visualName").textContent =
      colors[currentColor].name;
    document.querySelector("#productImage").alt =
      `Veloce 01 in ${colors[currentColor].name.toLowerCase()} colorway`;
    document.querySelector(".product-visual").className =
      `product-visual ${currentColor}`;
  }),
);
document.querySelectorAll(".sizes button:not(:disabled)").forEach((button) =>
  button.addEventListener("click", () => {
    currentSize = button.dataset.size;
    document.querySelectorAll(".sizes button").forEach((b) => {
      b.classList.toggle("selected", b === button);
      if (!b.disabled) b.setAttribute("aria-pressed", String(b === button));
    });
    document.querySelector("#sizeError").hidden = true;
  }),
);
document.querySelector("#addButton").addEventListener("click", () => {
  if (!currentSize) {
    document.querySelector("#sizeError").hidden = false;
    return;
  }
  bag.push({ color: currentColor, size: currentSize });
  updateBag();
  showToast(`Added to bag — ${colors[currentColor].name} / UK ${currentSize}`);
});
document
  .querySelector("#bagButton")
  .addEventListener("click", () => setDrawer(true));
document
  .querySelector("#closeDrawer")
  .addEventListener("click", () => setDrawer(false));
backdrop.addEventListener("click", () => setDrawer(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false);
});
document.querySelector("#menuButton").addEventListener("click", () => {
  const menu = document.querySelector("#mobileNav");
  const open = menu.hidden;
  menu.hidden = !open;
  document
    .querySelector("#menuButton")
    .setAttribute("aria-expanded", String(open));
  document
    .querySelector("#menuButton")
    .setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
document.querySelectorAll("#mobileNav a").forEach((link) =>
  link.addEventListener("click", () => {
    document.querySelector("#mobileNav").hidden = true;
    document
      .querySelector("#menuButton")
      .setAttribute("aria-expanded", "false");
    document
      .querySelector("#menuButton")
      .setAttribute("aria-label", "Open menu");
  }),
);
document.querySelector("#signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!document.querySelector("#signupForm").reportValidity()) return;
  document.querySelector("#signupMessage").textContent =
    "THANKS FOR YOUR INTEREST. THIS DEMO DOES NOT COLLECT EMAIL ADDRESSES.";
  document.querySelector("#signupForm").reset();
});
updateBag();
