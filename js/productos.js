// ============================================
// TECHNOLOGY STORE
// PRODUCTOS
// ============================================


const productos = [

    {
        id: 1,

        nombre: "Lenovo IdeaPad 3",

        descripcion:
            "Ryzen 5 | 8 GB RAM | SSD 512 GB",

        precio: 4299,

        imagen: "💻",

        stock: 10,

        categoria: "Laptop"
    },


    {
        id: 2,

        nombre: "PC Gaming Ryzen 5",

        descripcion:
            "Ryzen 5 | 16 GB RAM | SSD 1 TB",

        precio: 6499,

        imagen: "🖥️",

        stock: 5,

        categoria: "PC"
    },


    {
        id: 3,

        nombre: "AMD Ryzen 5 5600G",

        descripcion:
            "6 núcleos | 12 hilos | 4.4 GHz",

        precio: 1249,

        imagen: "⚙️",

        stock: 15,

        categoria: "Procesador"
    },


    {
        id: 4,

        nombre: "Kingston Fury 16 GB",

        descripcion:
            "DDR4 | 3200 MHz | 16 GB",

        precio: 399,

        imagen: "🧠",

        stock: 20,

        categoria: "Memoria RAM"
    },


    {
        id: 5,

        nombre: "SSD Kingston 1 TB",

        descripcion:
            "SSD NVMe | 1 TB | Alta velocidad",

        precio: 650,

        imagen: "💾",

        stock: 12,

        categoria: "Almacenamiento"
    },


    {
        id: 6,

        nombre: "Radeon RX 6600",

        descripcion:
            "8 GB GDDR6 | Gaming | PCI Express",

        precio: 2199,

        imagen: "🎮",

        stock: 7,

        categoria: "Tarjeta gráfica"
    },


    {
        id: 7,

        nombre: "Headset Gaming",

        descripcion:
            "Audio estéreo | Micrófono | USB",

        precio: 250,

        imagen: "🎧",

        stock: 25,

        categoria: "Accesorio"
    },


    {
        id: 8,

        nombre: "Teclado Gaming RGB",

        descripcion:
            "Mecánico | RGB | USB",

        precio: 320,

        imagen: "⌨️",

        stock: 18,

        categoria: "Accesorio"
    }

];



// ============================================
// AGREGAR AL CARRITO
// ============================================

function agregarAlCarrito(id) {

    const producto =
        productos.find(
            producto => producto.id === id
        );


    if (!producto) {

        return;

    }


    let carrito =
        JSON.parse(
            localStorage.getItem(
                "technologyStoreCarrito"
            )
        ) || [];


    const productoExistente =
        carrito.find(
            item => item.id === id
        );


    // ========================================
    // SI YA EXISTE
    // ========================================

    if (productoExistente) {

        if (
            productoExistente.cantidad <
            producto.stock
        ) {

            productoExistente.cantidad++;

        } else {

            alert(
                "No hay más unidades disponibles."
            );

            return;

        }

    }


    // ========================================
    // PRODUCTO NUEVO
    // ========================================

    else {

        carrito.push({

            id: producto.id,

            nombre: producto.nombre,

            descripcion:
                producto.descripcion,

            precio: producto.precio,

            imagen: producto.imagen,

            cantidad: 1

        });

    }


    // ========================================
    // GUARDAR
    // ========================================

    localStorage.setItem(

        "technologyStoreCarrito",

        JSON.stringify(carrito)

    );


    alert(
        `${producto.nombre} fue agregado al carrito.`
    );


    actualizarContadorProductos();

}



// ============================================
// CONTADOR DEL NAVBAR
// ============================================

function actualizarContadorProductos() {

    const carrito =
        JSON.parse(
            localStorage.getItem(
                "technologyStoreCarrito"
            )
        ) || [];


    const cantidad =
        carrito.reduce(

            (total, producto) => {

                return total +
                    producto.cantidad;

            },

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



// ============================================
// EJECUTAR AL CARGAR
// ============================================

document.addEventListener(

    "DOMContentLoaded",

    actualizarContadorProductos

);