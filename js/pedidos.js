// ============================================
// TECHNOLOGY STORE
// SISTEMA DE PEDIDOS - V5
// ============================================


// ============================================
// CONFIGURACIÓN
// ============================================

const CLAVE_CARRITO = "technologyStoreCarrito";
const CLAVE_PEDIDOS = "technologyStorePedidos";


// ============================================
// OBTENER CARRITO
// ============================================

function obtenerCarrito() {

    const carritoGuardado =
        localStorage.getItem(CLAVE_CARRITO);

    if (!carritoGuardado) {
        return [];
    }

    try {

        const carrito =
            JSON.parse(carritoGuardado);

        return Array.isArray(carrito)
            ? carrito
            : [];

    } catch (error) {

        console.error(
            "Error al leer el carrito:",
            error
        );

        return [];

    }

}


// ============================================
// FORMATEAR PRECIO
// ============================================

function formatoPrecio(precio) {

    return new Intl.NumberFormat(
        "es-BO",
        {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }
    ).format(Number(precio) || 0);

}


// ============================================
// CALCULAR SUBTOTAL
// ============================================

function calcularSubtotal(carrito) {

    return carrito.reduce(
        (total, producto) => {

            const precio =
                Number(producto.precio) || 0;

            const cantidad =
                Number(producto.cantidad) || 0;

            return total +
                (precio * cantidad);

        },
        0
    );

}


// ============================================
// MOSTRAR RESUMEN DEL PEDIDO
// ============================================

function mostrarResumenPedido() {

    const carrito =
        obtenerCarrito();

    const contenedor =
        document.getElementById(
            "resumen-pedido"
        );

    const totalElemento =
        document.getElementById(
            "total-pedido"
        );


    if (!contenedor || !totalElemento) {
        return;
    }


    contenedor.innerHTML = "";


    // ----------------------------------------
    // CARRITO VACÍO
    // ----------------------------------------

    if (carrito.length === 0) {

        contenedor.innerHTML = `

            <div class="pedido-vacio">

                <div class="icono-vacio">
                    🛒
                </div>

                <h3>
                    Tu carrito está vacío
                </h3>

                <p>
                    Agrega productos antes
                    de realizar un pedido.
                </p>

                <a
                    href="productos.html"
                    class="btn-volver-productos"
                >
                    🛍️ Ver productos
                </a>

            </div>

        `;

        totalElemento.textContent =
            "Bs. 0";

        return;

    }


    // ----------------------------------------
    // MOSTRAR PRODUCTOS
    // ----------------------------------------

    carrito.forEach(producto => {

        const precio =
            Number(producto.precio) || 0;

        const cantidad =
            Number(producto.cantidad) || 0;

        const subtotal =
            precio * cantidad;


        const item =
            document.createElement("div");


        item.className =
            "resumen-producto";


        item.innerHTML = `

            <div class="resumen-imagen">

                ${producto.imagen || "💻"}

            </div>


            <div class="resumen-info">

                <h3>
                    ${producto.nombre}
                </h3>

                <p>
                    ${cantidad} ×
                    Bs. ${formatoPrecio(precio)}
                </p>

            </div>


            <div class="resumen-subtotal">

                Bs.
                ${formatoPrecio(subtotal)}

            </div>

        `;


        contenedor.appendChild(item);

    });


    // ----------------------------------------
    // CÁLCULOS
    // ----------------------------------------

    const subtotal =
        calcularSubtotal(carrito);


    // Envío gratuito por compras
    // iguales o superiores a Bs. 1000

    const envio =
        subtotal >= 1000
            ? 0
            : 30;


    const total =
        subtotal + envio;


    // ----------------------------------------
    // INFORMACIÓN DE TOTALES
    // ----------------------------------------

    const totales =
        document.createElement("div");


    totales.className =
        "resumen-totales";


    totales.innerHTML = `

        <div class="fila-total">

            <span>
                Subtotal:
            </span>

            <strong>
                Bs. ${formatoPrecio(subtotal)}
            </strong>

        </div>


        <div class="fila-total">

            <span>
                Envío:
            </span>

            <strong>
                ${
                    envio === 0
                        ? "GRATIS"
                        : "Bs. " +
                          formatoPrecio(envio)
                }
            </strong>

        </div>


        <div class="fila-total total-final">

            <span>
                Total:
            </span>

            <strong>
                Bs. ${formatoPrecio(total)}
            </strong>

        </div>

    `;


    contenedor.appendChild(totales);


    // ----------------------------------------
    // TOTAL PRINCIPAL
    // ----------------------------------------

    totalElemento.textContent =
        `Bs. ${formatoPrecio(total)}`;

}


// ============================================
// GUARDAR PEDIDO
// ============================================

function guardarPedido(pedido) {

    const pedidosGuardados =
        localStorage.getItem(
            CLAVE_PEDIDOS
        );


    let pedidos = [];


    if (pedidosGuardados) {

        try {

            pedidos =
                JSON.parse(
                    pedidosGuardados
                );

        } catch (error) {

            pedidos = [];

        }

    }


    pedidos.push(pedido);


    localStorage.setItem(
        CLAVE_PEDIDOS,
        JSON.stringify(pedidos)
    );

}


// ============================================
// GENERAR NÚMERO DE PEDIDO
// ============================================

function generarNumeroPedido() {

    const fecha =
        new Date();


    const numero =
        fecha.getFullYear().toString() +
        (fecha.getMonth() + 1)
            .toString()
            .padStart(2, "0") +
        fecha.getDate()
            .toString()
            .padStart(2, "0") +
        fecha.getHours()
            .toString()
            .padStart(2, "0") +
        fecha.getMinutes()
            .toString()
            .padStart(2, "0") +
        fecha.getSeconds()
            .toString()
            .padStart(2, "0");


    return "TS-" + numero;

}


// ============================================
// PROCESAR PEDIDO
// ============================================

function procesarPedido(evento) {

    evento.preventDefault();


    const carrito =
        obtenerCarrito();


    // ----------------------------------------
    // COMPROBAR CARRITO
    // ----------------------------------------

    if (carrito.length === 0) {

        alert(
            "Tu carrito está vacío. " +
            "Agrega productos antes de realizar el pedido."
        );

        return;

    }


    // ----------------------------------------
    // DATOS DEL CLIENTE
    // ----------------------------------------

    const nombre =
        document.getElementById(
            "nombre"
        ).value.trim();


    const apellido =
        document.getElementById(
            "apellido"
        ).value.trim();


    const correo =
        document.getElementById(
            "correo"
        ).value.trim();


    const telefono =
        document.getElementById(
            "telefono"
        ).value.trim();


    const departamento =
        document.getElementById(
            "departamento"
        ).value;


    const ciudad =
        document.getElementById(
            "ciudad"
        ).value.trim();


    const direccion =
        document.getElementById(
            "direccion"
        ).value.trim();


    const referencia =
        document.getElementById(
            "referencia"
        ).value.trim();


    const pagoSeleccionado =
        document.querySelector(
            'input[name="pago"]:checked'
        );


    if (!pagoSeleccionado) {

        alert(
            "Selecciona un método de pago."
        );

        return;

    }


    // ----------------------------------------
    // CALCULAR TOTALES
    // ----------------------------------------

    const subtotal =
        calcularSubtotal(carrito);


    const envio =
        subtotal >= 1000
            ? 0
            : 30;


    const total =
        subtotal + envio;


    // ----------------------------------------
    // CREAR PEDIDO
    // ----------------------------------------

    const pedido = {

        numero:
            generarNumeroPedido(),

        fecha:
            new Date().toLocaleString(
                "es-BO"
            ),

        estado:
            "PENDIENTE",

        cliente: {

            nombre:
                nombre,

            apellido:
                apellido,

            correo:
                correo,

            telefono:
                telefono

        },

        entrega: {

            departamento:
                departamento,

            ciudad:
                ciudad,

            direccion:
                direccion,

            referencia:
                referencia

        },

        pago:
            pagoSeleccionado.value,

        productos:
            carrito,

        subtotal:
            subtotal,

        envio:
            envio,

        total:
            total

    };


    // ----------------------------------------
    // GUARDAR
    // ----------------------------------------

    guardarPedido(pedido);


    // ----------------------------------------
    // LIMPIAR CARRITO
    // ----------------------------------------

    localStorage.removeItem(
        CLAVE_CARRITO
    );


    // ----------------------------------------
    // GUARDAR PEDIDO ACTUAL
    // ----------------------------------------

    localStorage.setItem(
        "technologyStorePedidoActual",
        JSON.stringify(pedido)
    );


    // ----------------------------------------
    // REDIRIGIR
    // ----------------------------------------

    window.location.href =
        "pedido-confirmado.html";

}


// ============================================
// INICIALIZAR
// ============================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        mostrarResumenPedido();


        const formulario =
            document.getElementById(
                "form-pedido"
            );


        if (formulario) {

            formulario.addEventListener(
                "submit",
                procesarPedido
            );

        }

    }
);