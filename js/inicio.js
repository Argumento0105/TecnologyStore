// ============================================
// TECHNOLOGY STORE
// CARRUSEL PRINCIPAL
// ============================================

const slides =
    document.querySelectorAll(".slide");

const indicadores =
    document.querySelectorAll(".indicador");

const btnAnterior =
    document.getElementById("anterior");

const btnSiguiente =
    document.getElementById("siguiente");

let slideActual = 0;


// ============================================
// MOSTRAR SLIDE
// ============================================

function mostrarSlide(numero) {

    slides.forEach(
        slide => slide.classList.remove("activo")
    );

    indicadores.forEach(
        indicador =>
            indicador.classList.remove("activo")
    );


    slides[numero].classList.add("activo");

    indicadores[numero].classList.add("activo");

    slideActual = numero;

}


// ============================================
// SIGUIENTE
// ============================================

function siguienteSlide() {

    slideActual++;

    if (slideActual >= slides.length) {

        slideActual = 0;

    }

    mostrarSlide(slideActual);

}


// ============================================
// ANTERIOR
// ============================================

function anteriorSlide() {

    slideActual--;

    if (slideActual < 0) {

        slideActual =
            slides.length - 1;

    }

    mostrarSlide(slideActual);

}


// ============================================
// BOTONES
// ============================================

btnSiguiente.addEventListener(
    "click",
    siguienteSlide
);

btnAnterior.addEventListener(
    "click",
    anteriorSlide
);


// ============================================
// INDICADORES
// ============================================

indicadores.forEach(
    (indicador, indice) => {

        indicador.addEventListener(
            "click",
            () => mostrarSlide(indice)
        );

    }
);


// ============================================
// CAMBIO AUTOMÁTICO
// ============================================

setInterval(
    siguienteSlide,
    5000
);


// ============================================
// CONTADOR DEL CARRITO
// ============================================

function actualizarContadorInicio() {

    const carrito =
        JSON.parse(
            localStorage.getItem(
                "technologyStoreCarrito"
            )
        ) || [];


    const cantidad =
        carrito.reduce(
            (total, producto) =>
                total + producto.cantidad,
            0
        );


    const contador =
        document.getElementById(
            "contador-carrito"
        );


    if (contador) {

        contador.textContent =
            cantidad;

    }

}


actualizarContadorInicio();