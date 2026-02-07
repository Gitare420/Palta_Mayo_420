//VARIABLES Y DATOS ---

const menu = [
    { nombre: "Italiano", precio: 2500, desc: "Palta, Tomate, Mayo" },
    { nombre: "Completo", precio: 2200, desc: "Chucrut, Americana, Tomate" },
    { nombre: "A lo Pobre", precio: 3000, desc: "Huevo, Cebolla, Queso" },
    { nombre: "As", precio: 2800, desc: "Carne, Palta, Mayo" }
];

const salsas = [
    { nombre: "Ketchup", precio: 0 },
    { nombre: "Mostaza", precio: 0 },
    { nombre: "Mayo Casera", precio: 300 },
    { nombre: "Ají Chileno", precio: 0 },
    { nombre: "Salsa de Ajo", precio: 200 }
];

let pedido = {
    cliente: "",
    producto: null,
    extras: [],
    total: 0,
    estado: "Pendiente"
};


// --- 2. FUNCIONES DE PANTALLA (CONSOLA) ---

function verBoleta() {
    console.clear();
    console.log("=== BOLETA - FUENTE DE SODA EL Palta_Mayo420 ===");
    console.log("-----------------------------------------");
    console.log(`Cliente:  ${pedido.cliente}`);
    console.log(`Pedido:   ${pedido.producto.nombre}`);
    console.log(`Detalle:  ${pedido.producto.desc}`);
    
    if (pedido.extras.length > 0) {
        console.log(`Extras:   ${pedido.extras.join(", ")}`);
    } else {
        console.log(`Extras:   Ninguno`);
    }

    console.log("-----------------------------------------");
    console.log(`TOTAL A PAGAR: $${pedido.total}`);
    console.log("-----------------------------------------");

    if (pedido.estado === "Pendiente") {
        console.log("OPCIONES DISPONIBLES (Escribe y presiona Enter):");
        console.log("opcion(1) : Agregar Salsas/Extras");
        console.log("opcion(2) : Pagar y Finalizar");
    } else {
        console.log("PEDIDO PAGADO. Gracias por su compra.");
        console.log("Recargue la pagina (F5) para un nuevo cliente.");
    }
}

function mostrarSalsas() {
    console.log("--- SALSAS DISPONIBLES ---");
    
    for (let i = 0; i < salsas.length; i++) {
        console.log(`[${i + 1}] ${salsas[i].nombre} (+$${salsas[i].precio})`);
    }
    console.log("Para elegir usa: agregarExtra(numero)");
}


//FUNCIONES DE INTERACCIÓN

// CAMBIO: Ahora la función se llama 'opcion'
window.opcion = function(seleccion) {
    if (pedido.estado === "Pagado") {
        alert("El pedido ya está cerrado.");
        return;
    }

    switch(seleccion) {
        case 1: 
            mostrarSalsas();
            break;
        case 2: 
            pedido.estado = "Pagado";
            alert(`Gracias don/doña ${pedido.cliente}. Son $${pedido.total}.`);
            verBoleta();
            break;
        default:
            console.warn("Opcion no valida. Usa opcion(1) o opcion(2)");
    }
}

window.agregarExtra = function(numero) {
    if (pedido.estado === "Pagado") return;

    let indice = numero - 1;

    if (salsas[indice]) {
        let salsaElegida = salsas[indice];
        
        pedido.extras.push(salsaElegida.nombre);
        pedido.total += salsaElegida.precio;
        
        console.log(`Agregado: ${salsaElegida.nombre}`);
        verBoleta(); 
    } else {
        alert("Esa salsa no existe.");
    }
}


//INICIO DEL PROGRAMA ---

function iniciarSistema() {
    let nombre = prompt("Bienvenido a Palta_Mayo_420. Ingrese su nombre:");
    
    while (!nombre) {
        nombre = prompt("Por favor, ingrese un nombre para continuar:");
    }
    pedido.cliente = nombre;

    let eleccion = prompt(
        `Hola ${nombre}, seleccione su pedido:\n` +
        `1. Italiano ($2500)\n` +
        `2. Completo ($2200)\n` +
        `3. A lo Pobre ($3000)\n` +
        `4. As ($2800)`
    );

    let indiceMenu = parseInt(eleccion) - 1;

    if (menu[indiceMenu]) {
        pedido.producto = menu[indiceMenu];
        pedido.total = menu[indiceMenu].precio;
        
        alert(`Seleccionado: ${pedido.producto.nombre}`);
        verBoleta();
    } else {
        alert("Opcion no valida. Reiniciando...");
        location.reload();
    }
}

setTimeout(iniciarSistema, 1000);