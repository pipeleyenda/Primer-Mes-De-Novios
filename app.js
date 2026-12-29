// Decoraciones animadas de tulipanes 💜
document.addEventListener("DOMContentLoaded", () => {
  const garden = document.createElement("div");
  garden.className = "tulip-garden";
  garden.setAttribute("aria-hidden", "true");

  const positions = [
    { left: "2%", bottom: "2%", scale: 0.85, delay: "0s" },
    { left: "8%", bottom: "0%", scale: 1.05, delay: "0.7s" },
    { right: "3%", bottom: "1%", scale: 0.95, delay: "0.35s" },
    { right: "9%", bottom: "0%", scale: 0.72, delay: "1.1s" },
    { left: "18%", bottom: "-8px", scale: 0.62, delay: "1.5s" },
    { right: "19%", bottom: "-10px", scale: 0.66, delay: "0.9s" }
  ];

  positions.forEach((item, index) => {
    const tulip = document.createElement("span");
    tulip.className = `tulip tulip-${(index % 4) + 1}`;
    tulip.style.left = item.left || "auto";
    tulip.style.right = item.right || "auto";
    tulip.style.bottom = item.bottom;
    tulip.style.setProperty("--tulip-scale", item.scale);
    tulip.style.animationDelay = item.delay;
    tulip.innerHTML = `
      <span class="tulip-flower">
        <i></i><i></i><i></i>
      </span>
      <span class="tulip-stem"></span>
      <span class="tulip-leaf leaf-left"></span>
      <span class="tulip-leaf leaf-right"></span>`;
    garden.appendChild(tulip);
  });

  document.body.appendChild(garden);

  // Pequeños pétalos luminosos que recorren suavemente la página.
  const petalLayer = document.createElement("div");
  petalLayer.className = "petal-layer";
  petalLayer.setAttribute("aria-hidden", "true");
  document.body.appendChild(petalLayer);

  for (let i = 0; i < 12; i++) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.style.left = `${(i * 17 + 5) % 100}%`;
    petal.style.animationDelay = `${(i % 6) * 2.2}s`;
    petal.style.animationDuration = `${14 + (i % 5) * 3}s`;
    petal.style.setProperty("--sway", `${(i % 2 ? 1 : -1) * (25 + i * 3)}px`);
    petalLayer.appendChild(petal);
  }
});
