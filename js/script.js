const mensajes = [
    "Perdón por lo que dije…",
    "No estuvo bien reaccionar así",
    "Hablé desde el enojo,\nno desde el amor",
    "No quiero perderte por un capricho",
    "Voy a ser mejor",
    "Te amo.\n¿Me perdonas? ❤️"
];

let index = 0;
const texto = document.getElementById("texto");
const botones = document.querySelector(".botones");

function mostrarMensaje() {
    texto.classList.remove("visible");

    setTimeout(() => {
        texto.innerText = mensajes[index];
        texto.classList.add("visible");
        index++;

        if (index < mensajes.length) {
            setTimeout(mostrarMensaje, 3000);
        } else {
            // Mostrar botones al final
            botones.style.display = "flex";
        }
    }, 1000);
}

mostrarMensaje();

// ❤️ Corazones flotando
function crearCorazon() {
    const corazon = document.createElement("div");
    corazon.className = "corazon";
    corazon.innerText = "❤️";
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 8000);
}

setInterval(crearCorazon, 300);

// 🎯 Botones
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");

// Pantalla bonita (SÍ)
const pantallaSi = document.getElementById("pantalla-si");

// Modal error (NO)
const modal = document.getElementById("modal-error");
const cerrarModal = document.getElementById("cerrar-modal");

btnSi.addEventListener("click", () => {
    pantallaSi.style.display = "flex";
});

btnNo.addEventListener("click", () => {
    modal.style.display = "flex";
});

cerrarModal.addEventListener("click", () => {
    modal.style.display = "none";
});

const cerrarPantalla = document.getElementById("cerrar-pantalla");

cerrarPantalla.addEventListener("click", () => {
    pantallaSi.style.display = "none";
});
