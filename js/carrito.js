// ============================================
// TECHNOLOGY STORE
// SISTEMA DE CARRITO
// ============================================


// ============================================
// OBTENER CARRITO
// ============================================

function obtenerCarrito() {

    const carritoGuardado =
        localStorage.getItem("technologyStoreCarrito");

    if (carritoGuardado) {

        return JSON.parse(carritoGuardado);

    }

    return [];

}



// ============================================
// GUARDAR CARRITO
// ============================================

function guardarCarrito(carrito) {

    localStorage.setItem(
        "technologyStoreCarrito",
        JSON.stringify(carrito)
    );

}



// ============================================
// FORMATEAR PRECIO
// ============================================

function formatoPrecio(precio) {

    return new Intl.NumberFormat(
        "es-BO",
        {
            minimumFractionDigits: 0
        }
    ).format(precio);

}



// ============================================
// MOSTRAR CARRITO
// ============================================

function mostrarCarrito() {

    const carrito = obtenerCarrito();

    const lista =
        document.getElementById("lista-carrito");

    const carritoVacio =
        document.getElementById("carrito-vacio");

    const btnPedido =
        document.getElementById("btn-pedido");

    const btnVaciar =
        document.getElementById("btn-vaciar");


    lista.innerHTML = "";


    // ----------------------------------------
    // CARRITO VACÍO
    // ----------------------------------------

    if (carrito.length === 0) {

        carritoVacio.style.display = "block";

        btnPedido.disabled = true;

        btnVaciar.disabled = true;

        actualizarResumen();

        actualizarContador();

        return;

    }


    carritoVacio.style.display = "none";

    btnPedido.disabled = false;

    btnVaciar.disabled = false;


    // ----------------------------------------
    // MOSTRAR PRODUCTOS
    // ----------------------------------------

    carrito.forEach(producto => {

        const item =
            document.createElement("div");

        item.classList.add("item-carrito");


        const subtotal =
            producto.precio * producto.cantidad;


        item.innerHTML = `

            <div class="item-imagen">

                ${producto.imagen}

            </div>


            <div class="item-info">

                <h3>
                    ${producto.nombre}
                </h3>

                <p>
                    ${producto.descripcion}
                </p>

                <div class="item-precio">

                    Bs. ${formatoPrecio(producto.precio)}

                </div>


                <div class="cantidad">

                    <button
                        class="btn-cantidad"
                        onclick="cambiarCantidad(
                            ${producto.id},
                            -1
                        )"
                    >
                        −
                    </button>


                    <span>
                        ${producto.cantidad}
                    </span>


                    <button
                        class="btn-cantidad"
                        onclick="cambiarCantidad(
                            ${producto.id},
                            1
                        )"
                    >
                        +
                    </button>

                </div>

            </div>


            <div class="item-subtotal">

                <strong>

                    Bs.
                    ${formatoPrecio(subtotal)}

                </strong>


                <button
                    class="btn-eliminar"
                    onclick="eliminarProducto(
                        ${producto.id}
                    )"
                >

                    🗑️ Eliminar

                </button>

            </div>

        `;


        lista.appendChild(item);

    });


    actualizarResumen();

    actualizarContador();

}



// ============================================
// CAMBIAR CANTIDAD
// ============================================

function cambiarCantidad(id, cambio) {

    let carrito = obtenerCarrito();


    const producto =
        carrito.find(item => item.id === id);


    if (!producto) {

        return;

    }


    producto.cantidad += cambio;


    // No permitir cantidades menores a 1

    if (producto.cantidad <= 0) {

        carrito =
            carrito.filter(
                item => item.id !== id
            );

    }


    guardarCarrito(carrito);

    mostrarCarrito();

}



// ============================================
// ELIMINAR PRODUCTO
// ============================================

function eliminarProducto(id) {

    let carrito = obtenerCarrito();


    carrito =
        carrito.filter(
            producto => producto.id !== id
        );


    guardarCarrito(carrito);

    mostrarCarrito();

}



// ============================================
// VACIAR CARRITO
// ============================================

function vaciarCarrito() {

    const carrito =
        obtenerCarrito();


    if (carrito.length === 0) {

        return;

    }


    const confirmar =
        confirm(
            "¿Seguro que deseas vaciar el carrito?"
        );


    if (confirmar) {

        localStorage.removeItem(
            "technologyStoreCarrito"
        );


        mostrarCarrito();

    }

}



// ============================================
// CALCULAR SUBTOTAL
// ============================================

function calcularSubtotal() {

    const carrito =
        obtenerCarrito();


    return carrito.reduce(

        (total, producto) => {

            return total +
                producto.precio *
                producto.cantidad;

        },

        0

    );

}



// ============================================
// CALCULAR CANTIDAD TOTAL
// ============================================

function calcularCantidadProductos() {

    const carrito =
        obtenerCarrito();


    return carrito.reduce(

        (total, producto) => {

            return total +
                producto.cantidad;

        },

        0

    );

}



// ============================================
// ACTUALIZAR RESUMEN
// ============================================

function actualizarResumen() {

    const subtotal =
        calcularSubtotal();


    // Envío gratis si no hay productos
    // Bs. 30 cuando existe una compra

    const envio =
        subtotal > 0 ? 30 : 0;


    const total =
        subtotal + envio;


    document.getElementById(
        "resumen-productos"
    ).textContent =
        `Bs. ${formatoPrecio(subtotal)}`;


    document.getElementById(
        "resumen-envio"
    ).textContent =
        `Bs. ${formatoPrecio(envio)}`;


    document.getElementById(
        "resumen-total"
    ).textContent =
        `Bs. ${formatoPrecio(total)}`;

}



// ============================================
// ACTUALIZAR CONTADOR
// ============================================

function actualizarContador() {

    const cantidad =
        calcularCantidadProductos();


    const contador =
        document.getElementById(
            "contador-carrito"
        );


    if (contador) {

        contador.textContent =
            cantidad;

    }

}



// ============================================
// REALIZAR PEDIDO
// ============================================

function realizarPedido() {

    const carrito =
        obtenerCarrito();


    if (carrito.length === 0) {

        alert(
            "Tu carrito está vacío."
        );

        return;

    }


    alert(
        "¡Excelente! Tu pedido está listo. " +
        "En la V4 agregaremos el formulario " +
        "con los datos del cliente."
    );

}



// ============================================
// EVENTOS
// ============================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        mostrarCarrito();


        const btnVaciar =
            document.getElementById(
                "btn-vaciar"
            );


        if (btnVaciar) {

            btnVaciar.addEventListener(
                "click",
                vaciarCarrito
            );

        }


        const btnPedido =
            document.getElementById(
                "btn-pedido"
            );


        if (btnPedido) {

            btnPedido.addEventListener(
                "click",
                realizarPedido
            );

        }

    }
);