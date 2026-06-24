// Lista de palabras comunes que el buscador debe ignorar
const stopWords = ["el", "la", "los", "las", "un", "una", "unos", "unas", "y", "o", "en", "para", "con", "de", "del", "que", "es", "su", "sus", "al", "por", "lo", "como", "mas", "para", "por"];

// Función para limpiar el texto y convertirlo en una lista de palabras limpias
function limpiarTexto(texto) {
    return texto
        .toLowerCase()
        .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'\n]/g, " ") // Quita signos de puntuación
        .split(" ")
        .map(palabra => palabra.trim())
        .filter(palabra => palabra.length > 2 && !stopWords.includes(palabra)); // Quita palabras vacías y stopWords
}

function analizarCompatibilidad() {
    const textoAnuncio = document.getElementById("anuncio").value;
    const textoCV = document.getElementById("cv").value;

    if (!textoAnuncio || !textoCV) {
        alert("Por favor, rellena ambos campos antes de realizar el análisis.");
        return;
    }

    // 1. Procesar y limpiar los textos
    const palabrasAnuncio = limpiarTexto(textoAnuncio);
    const palabrasCV = limpiarTexto(textoCV);

    // 2. Obtener palabras únicas requeridas por la empresa
    const keywordsUnicasAnuncio = [...new Set(palabrasAnuncio)];

    const encontradas = [];
    const faltantes = [];

    // 3. Comparar qué palabras del anuncio tiene el CV y cuáles le faltan
    keywordsUnicasAnuncio.forEach(palabra => {
        if (palabrasCV.includes(palabra)) {
            encontradas.push(palabra);
        } else {
            faltantes.push(palabra);
        }
    });

    // 4. Calcular el porcentaje de coincidencia
    const totalKeywords = keywordsUnicasAnuncio.length;
    const porcentaje = totalKeywords > 0 ? Math.round((encontradas.length / totalKeywords) * 100) : 0;

    // --- RENDERIZADO VISUAL EN EL DOM ---

    // Cambiar el número gigante del porcentaje
    document.getElementById("porcentaje").innerText = `${porcentaje}%`;

    // Limpiar y rellenar las etiquetas VERDES (Encontradas)
    const containerEncontradas = document.getElementById("container-encontradas");
    containerEncontradas.innerHTML = ""; 
    encontradas.forEach(palabra => {
        const span = document.createElement("span");
        span.className = "tag tag-found";
        span.innerText = palabra;
        containerEncontradas.appendChild(span);
    });

    // Limpiar y rellenar las etiquetas NARANJAS (Faltantes)
    const containerFaltantes = document.getElementById("container-faltantes");
    containerFaltantes.innerHTML = ""; 
    faltantes.forEach(palabra => {
        const span = document.createElement("span");
        span.className = "tag tag-missing";
        span.innerText = `${palabra} ×`;
        containerFaltantes.appendChild(span);
    });

    // --- LÓGICA DEL MEDIDOR CIRCULAR (Corregido: Fuera del bucle) ---
    const grados = Math.round((porcentaje / 100) * 360);
    
    let colorProgreso = "#ef4444"; // Rojo (bajo)
    if (porcentaje >= 40 && porcentaje < 70) {
        colorProgreso = "#f59e0b"; // Naranja/Amarillo (medio)
    } else if (porcentaje >= 70) {
        colorProgreso = "#10b981"; // Verde (alto)
    }

    const medidor = document.getElementById("medidor-progreso");
    if (medidor) {
        medidor.style.background = `conic-gradient(${colorProgreso} ${grados}deg, #e2e8f0 ${grados}deg)`;
    }

    // Intercambiar pantallas para mostrar el reporte del Dashboard
    document.getElementById("mensaje-inicio").style.display = "none";
    document.getElementById("pantalla-resultados").style.display = "block";
}
function irAOpciones() {
    // Abre la ventana de opciones de pago en una pestaña nueva
    window.open("opciones.html", "_blank");
}