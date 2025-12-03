function calcularPrecio(servicio, cejas, diseno) {
    let precio = 0;

    if (servicio.includes("5000")) precio = 5000;
    if (servicio.includes("6000")) precio = 6000;

    if (cejas) precio += 2000;
    if (diseno) precio += 1000;

    return precio;
}

function enviarWhatsApp() {
    const nombre = document.getElementById("nombre").value;
    const hora = document.getElementById("hora").value;
    const servicio = document.getElementById("servicio").value;
    const cejas = document.getElementById("cejas").checked;
    const diseno = document.getElementById("diseno").checked;

    const precio = calcularPrecio(servicio, cejas, diseno);

    const mensaje = 
        `📌 RESERVA BARBER JEFFF\n` +
        `👤 Nombre: ${nombre}\n` +
        `⏰ Hora: ${hora}\n` +
        `💈 Servicio: ${servicio}\n` +
        `✨ Extras: ${cejas ? "Cejas/Limpieza " : ""}${diseno ? "Diseño" : ""}\n` +
        `💰 Total: ${precio} pesos`;

    const url = `https://wa.me/573044904492?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
}

function pagarNequi() {
    alert("📲 Para pagar por NEQUI envía el valor al número: 3215642184\nA nombre de: Barber Jefff");
}
