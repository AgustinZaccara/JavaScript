let userInput = "";
const greeting = "¡Bienvenido a KINGFIT!";
const products = ["Producto 1", "Producto 2", "Producto 3"];
let cart = [];

function startSimulator() {
    alert(greeting);
    userInput = prompt("¿Qué producto desea agregar? (1, 2, 3 para seleccionar, 'salir' para terminar)");
    processInput();
}

function processInput() {
    while (userInput !== "salir") {
        if (userInput === "1" || userInput === "2" || userInput === "3") {
            let selectedProduct = products[parseInt(userInput) - 1];
            cart.push(selectedProduct);
            alert(`Agregaste: ${selectedProduct}`);
        } else if (userInput) {
            alert("Opción no válida. Por favor, seleccione 1, 2, 3 o 'salir'.");
        }
        userInput = prompt("¿Qué producto desea agregar? (1, 2, 3 para seleccionar, 'salir' para terminar)");
    }
    showResults();
}

function showResults() {
    if (confirm("¿Desea ver el carrito?")) {
        console.log("Carrito:", cart);
        alert(`Productos en el carrito: ${cart.join(", ")}`);
    } else {
        console.log("Usuario no quiso ver el carrito.");
    }
}

startSimulator();