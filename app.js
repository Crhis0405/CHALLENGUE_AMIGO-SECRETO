// Lista de amigos
let amigos = [];
let sorteados = []; // nueva lista para los que ya salieron

// Agregar amigos a la lista
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();
    const listaDeAmigos = document.getElementById("listaAmigos");
    const errorMessage = document.querySelector(".error-message") || createErrorMessage();

    if (nombre === "") {
        mostrarError("Este es un nombre inválido, por favor ingresa uno válido", errorMessage, input);
        return;
    }

    if (amigos.includes(nombre)) {
        mostrarError("Este nombre ya se encuentra registrado", errorMessage, input);
        return;
    }

    errorMessage.style.display = "none";

    amigos.push(nombre);

    // Crear elemento de lista con botón de eliminar
    const li = document.createElement("li");
    li.textContent = nombre + " ";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => eliminarAmigo(nombre, li);

    li.setAttribute("data-nombre", nombre); // guardar el nombre como atributo
    listaDeAmigos.appendChild(li);
    li.appendChild(deleteBtn);

    // Limpiar input
    input.value = "";
    input.focus();
}

// Mostrar errores
function mostrarError(mensaje, errorMessage, input) {
    errorMessage.textContent = mensaje;
    errorMessage.style.display = "block";
    input.focus();
}

// Crear mensaje de error si no existe
function createErrorMessage() {
    const inputWrapper = document.querySelector(".input-wrapper");
    const errorMessage = document.createElement("div");
    errorMessage.className = "error-message";
    errorMessage.style.color = "red";
    errorMessage.style.marginTop = "5px";
    inputWrapper.parentNode.insertBefore(errorMessage, inputWrapper.nextSibling);
    return errorMessage;
}

// Eliminar amigo
function eliminarAmigo(nombre, element) {
    amigos = amigos.filter(amigo => amigo !== nombre);
    sorteados = sorteados.filter(amigo => amigo !== nombre); // por si ya estaba sorteado
    element.remove();

    if (amigos.length === 0) {
        document.getElementById("resultado").style.display = "none";
    }
}

// Sortear amigo
function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    const errorMessage = document.querySelector(".error-message");

    // Filtrar solo los que no han sido sorteados
    const disponibles = amigos.filter(amigo => !sorteados.includes(amigo));

    if (disponibles.length === 0) {
        errorMessage.textContent = "Ya se sortearon todos los amigos en esta ronda";
        errorMessage.style.display = "block";
        resultado.style.display = "none";
        return;
    }

    errorMessage.style.display = "none";

    const indiceAleatorio = Math.floor(Math.random() * disponibles.length);
    const amigoSecreto = disponibles[indiceAleatorio];

    // Guardamos el nombre en la lista de sorteados
    sorteados.push(amigoSecreto);

    // Mostrar el resultado
    resultado.innerHTML = `<li>¡El amigo secreto es: <strong>${amigoSecreto}</strong>!</li>`;
    resultado.style.display = "block";

    // Buscar el <li> correspondiente en la lista y tacharlo
    const li = document.querySelector(`#listaAmigos li[data-nombre="${amigoSecreto}"]`);
    if (li) {
        li.style.textDecoration = "line-through"; // tachado
        li.style.opacity = "0.6"; // opcional: se ve deshabilitado
    }
}

// Enter para agregar amigos
document.getElementById("amigo").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        agregarAmigo();
    }
});


//casi que no la logro