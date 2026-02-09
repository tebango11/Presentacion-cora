const input = document.getElementById("nombre");
const btn = document.getElementById("btnCrear");

const heartArea = document.getElementById("heartArea");
const heart = document.getElementById("heart");
const finalText = document.getElementById("finalText");
const placeholder = document.getElementById("placeholder");

function limpiarNombre(nombre) {
  return nombre
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 20);
}

function enCorazon(x, y) {
  // Ecuación típica del corazón (aprox)
  // (x^2 + y^2 - 1)^3 - x^2 * y^3 <= 0
  const a = x * x + y * y - 1;
  return (a * a * a - x * x * y * y * y) <= 0;
}

function crearCorazon(nombre) {

  heart.innerHTML = "";

  const W = 520;
  const H = 260;
  const step = 12;

  const mini = nombre;

  for (let py = 0; py <= H; py += step) {
    for (let px = 0; px <= W; px += step) {

      const x = (px - W / 2) / (W / 2) * 1.2;
      const y = -((py - H / 2) / (H / 2)) * 1.2;

      if (enCorazon(x, y)) {

        const span = document.createElement("span");
        span.className = "cell";

        span.style.animationDelay = `${Math.random() * 1.6}s`;
        span.style.opacity = `${0.7 + Math.random() * 0.3}`;

        span.style.left = `${px}px`;
        span.style.top = `${py}px`;

        span.innerHTML = `<em>${mini}</em>`;

        heart.appendChild(span);
      }
    }
  }

  finalText.innerHTML = `Te amo, <span>${nombre}</span> 💖`;
}


function ejecutar() {
  const nombre = limpiarNombre(input.value);
  if (!nombre) {
    input.focus();
    input.style.boxShadow = "0 0 0 4px rgba(255,77,141,.18)";
    setTimeout(() => (input.style.boxShadow = ""), 500);
    return;
  }

  placeholder.classList.add("hidden");
  heartArea.classList.remove("hidden");

  crearCorazon(nombre);
}

btn.addEventListener("click", ejecutar);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") ejecutar();
});

// Demo opcional (puedes borrar)
input.value = "";
