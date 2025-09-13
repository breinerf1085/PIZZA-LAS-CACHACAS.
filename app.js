// ...existing code...
let cart = [];

// Añadir productos al carrito
function addToCart(product, price) {
  cart.push({ product, price });
  renderCart();
}

// Personalizar pizza familiar
function personalizarFamiliar() {
  let opciones = ["Hawaiana", "Jamón", "Pollo", "Ranchera"];
  let cantidades = {};
  let total = 0;

  for (let i = 0; i < opciones.length; i++) {
    let cant = prompt(`¿Cuántas porciones de ${opciones[i]} quieres?`);
    cant = parseInt(cant);
    if (cant && cant > 0) {
      cantidades[opciones[i]] = cant;
      total += cant * 5000;
    }
  }

  let descripcion = "Pizza Familiar:";
  for (let key in cantidades) {
    descripcion += ` ${key} x${cantidades[key]},`;
  }
  cart.push({ product: descripcion.slice(0, -1), price: total });

  renderCart();
}

// Mostrar el carrito
function renderCart() {
  const list = document.getElementById("cart-list");
  list.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.product} - $${item.price.toLocaleString('es-CO')}`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "x";
    removeBtn.onclick = () => removeItem(index);
    li.appendChild(removeBtn);

    list.appendChild(li);
  });

  document.getElementById("total").textContent = "Total: $" + total.toLocaleString('es-CO');
}

// Eliminar item individual
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Vaciar carrito
function clearCart() {
  cart = [];
  renderCart();
}

// Consultar bebida
function askDrink() {
  let bebida = prompt("¿Qué bebida deseas?");
  if (bebida) {
    alert("Una vez envíes tu orden y la confirmemos, te diremos si está disponible y su precio 🥤");
    cart.push({ product: `Bebida: ${bebida}`, price: 0 });
    renderCart();
  }
}

// Finalizar pedido
function checkout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío 🍕");
    return;
  }

  const esDomicilio = confirm("¿Es un pedido a domicilio? (Aceptar = Sí, Cancelar = No)");

  if (esDomicilio && navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        enviarWhatsApp(latitude, longitude); // Envia directo a WhatsApp
      },
      () => {
        alert("No se pudo obtener tu ubicación, se enviará sin ubicación.");
        enviarWhatsApp();
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  } else {
    enviarWhatsApp();
  }
}

// Función para abrir WhatsApp con mensaje
function enviarWhatsApp(lat, lon) {
  let mensaje = "¡Hola! Quiero hacer mi pedido:\n\n";
  cart.forEach(item => {
    mensaje += `${item.product} - $${item.price.toLocaleString('es-CO')}\n`;
  });
  mensaje += `\nTotal: $${cart.reduce((acc, item) => acc + item.price, 0).toLocaleString('es-CO')}`;

  if (lat && lon) {
    mensaje += `\nMi ubicación: https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
  }

  const numeroWhatsApp = "+573196898605";
  const url = `https://wa.me/${numeroWhatsApp.replace(/\D/g,'')}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, "_blank");
}

// Rotación de mensajes motivadores
const mensajes = [
  "🤩 Antojado? ¡Come y disfruta con el mejor sabor de Pizza Las Cachacas!",
  "🔥 Cada mordisco es un pedacito de felicidad.",
  "🍕 Del horno a tu corazón, siempre con amor.",
  "💛 Ven, comparte y disfruta momentos únicos con nosotros.",
  "✨ Pizza Las Cachacas: más que sabor, una experiencia."
];

let idx = 0;
function cambiarMensaje() {
  const slogan = document.getElementById("slogan");
  slogan.textContent = mensajes[idx];
  idx = (idx + 1) % mensajes.length;
}
setInterval(cambiarMensaje, 4000);
cambiarMensaje();
const boton = document.getElementById("miBoton");
const modal = document.getElementById("miModal");
const cerrar = document.querySelector(".cerrar");
const texto = document.getElementById("ubicacionTexto");
const mapLink = document.getElementById("mapLink");

boton.addEventListener("click", () => {
  modal.style.display = "block"; // Mostrar modal
  texto.textContent = "Obteniendo tu ubicación...";
  mapLink.style.display = "none";

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        texto.textContent = `Latitud: ${lat}, Longitud: ${lon}`;
        mapLink.href = `https://www.google.com/maps?q=${lat},${lon}`;
        mapLink.style.display = "inline-block";
      },
      (err) => {
        texto.textContent = "No se pudo obtener tu ubicación";
      }
    );
  } else {
    texto.textContent = "Tu navegador no soporta geolocalización";
  }
});

// Cerrar modal al hacer clic en X
cerrar.addEventListener("click", () => {
  modal.style.display = "none";
});

// Cerrar modal al hacer clic fuera de él
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
