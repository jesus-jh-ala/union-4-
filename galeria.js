// 1. ARTÍCULOS ESCOLARES 
const articulosEscolares = [
    { nombre: "Lápices de grafito (2B, HB)", precio: 8, imagen: "c:\Users\admin\AppData\Local\Packages\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\LocalState\sessions\069CE7A1EDDAAB05618FA9C98CEF9F7928806782\transfers\2026-49\WhatsApp Image 2026-12-08 at 10.44.23 AM.jpeg" },
    { nombre: "Bolígrafos (tinta negra, azul, roja, de gel, borrables)", precio: 12, imagen: "boligrafos.JFIF" },
    { nombre: "Portaminas y minas de repuesto", precio: 25, imagen: "portaminas.JFIF" },
    { nombre: "Correctores (en cinta, líquidos, tipo pluma)", precio: 22, imagen: "correctores.JFIF" },
    { nombre: "Gomas de borrar (de migajón, plásticas, bicolor)", precio: 10, imagen: "gomas.JFIF" },
    { nombre: "Cuadernos y libretas de todo tipo", precio: 35, imagen: "cuadernos.JFIF" },
    { nombre: "Carpetas de argollas con sus repuestos de hojas", precio: 65, imagen: "carpetas_argollas.JFIF" },
    { nombre: "Geometría, Medición y Juegos de geometría", precio: 45, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS47a4WZ-o-9QkaA0rana_PBYntKqYo45btCbFQUo-nA&s=10" },
    { nombre: "Reglas flexibles y escalímetros", precio: 30, imagen: "https://m.media-amazon.com/images/I/81DdaggVpnL._AC_UF350,350_QL80_.jpg" },
    { nombre: "Carpetas escolares", precio: 20, imagen: "https://m.media-amazon.com/images/I/71uBmArTdML.jpg" },
    { nombre: "Separadores y fundas plásticas para hojas", precio: 28, imagen: "https://http2.mlstatic.com/D_NQ_NP_671054-MLM91078549911_082025-O.webp" },
    { nombre: "Lapiceras", precio: 75, imagen: "https://i5-mx.walmartimages.com/asr/a8c45bd7-a8c9-40cd-909c-d75b0da4a943.2ea74571a9a29e3982ddea04ae7488be.png?odnHeight=612&odnWidth=612&odnBg=FFFFFF" },
    { nombre: "Mochilas", precio: 320, imagen: "https://www.bondsboutique.com.mx/cdn/shop/files/Collage_de_mochila_negra_en_estudio_700x700.png?v=1791928926" },
    { nombre: "Etiquetas escolares adheribles", precio: 15, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSv52Vvvb0PDOluw0mCSBirt-fiL5KwX-Y6NSTDRKFJrJ-QdIO-fYp2o_G&s=10" },
    { nombre: "Marcatextos (colores neón y pastel)", precio: 18, imagen: "https://http2.mlstatic.com/D_NQ_NP_977456-MLM114302828525_072026-O.webp" },
    { nombre: "Marcadores para pizarrón blanco", precio: 24, imagen: "https://images-na.ssl-images-amazon.com/images/I/81CjTbHztWL._AC_UL375_SR375,375_.jpg" },
    { nombre: "Marcadores permanentes delgados", precio: 22, imagen: "https://m.media-amazon.com/images/I/81iJtmE2VnL._AC_UF894,1000_QL80_.jpg" },
    { nombre: "Tijeras escolares (punta roma)", precio: 20, imagen: "https://http2.mlstatic.com/D_NQ_NP_817778-MLM106920499770_022026-O.webp" },
    { nombre: "Plastilina (en barra o bloques)", precio: 16, imagen: "https://proesa.com/cdn/shop/files/art_605018_01_635x.jpg?v=1793595013" },
    { nombre: "Colores de madera", precio: 55, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtPz5OhmP7-1Hf6bTHiu4WvHdYlGDmDKXZ5qtaJLOKGg&s=10" },
    { nombre: "Acuarelas escolares", precio: 38, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB0DNKT3VxL2Wy_hYiwnemCQ_WDxZi1KSLIHY_Kirg7A&s=10" },
    { nombre: "Papel calca", precio: 5, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi8eOuMBiXdo7gz3X1fO3J7yd3vpTGUhdSybwojTC4kYKx2LB75tRog7U&s=10" },
    { nombre: "Sacapuntas", precio: 10, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC100cnZkyn9IqNA0b8hsIHqJAmN6MBlmxVUfvj_DWoA&s=10" }
];

// 2. ARTÍCULOS DE OFICINA
const articulosOficina = [
    { nombre: "Cajas y paquetes de papel bond", precio: 130, imagen: "https://www.papeleriamorelos.com.mx/storage/productos/598-168-Rotafoliojpg" },
    { nombre: "Papel opalina y papel carbón", precio: 45, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcwX4Tk-LHUViqcbsLijioDTal5bS7UwPjevxccVhFrCzSLsTr3JoiZwA&s=10" },
    { nombre: "Carpetas de tres argollas", precio: 75, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJo6ElbK1lhO30sbbv4aMX2Oz8BqT9yGRqCKOLbOFNDHGjM3MpcVMtyO0&s=10" },
    { nombre: "Folders (manila, de colores, colgantes)", precio: 60, imagen: "https://www.shutterstock.com/image-photo/file-folders-sheets-paper-isolated-260nw-2624379841.jpg" },
    { nombre: "Protectores de hojas", precio: 50, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoRbOiF_u5mdY7ZVktpD0nHSys3RkWFdZ_guIIOlz8Bg&s" },
    { nombre: "Grapas", precio: 18, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAN6AzFdsAPXTbFJxfiz-eqTl87aok3ZU4ZeCWN4JzSzCiVWxKHhP6gso3&s=10" },
    { nombre: "Engrapadoras (escritorio y uso pesado)", precio: 110, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlLq3EwEuxPQY34y8YPBSgMQxr51qimrfyCd4J1CbafQ&s=10" },
    { nombre: "Quitagrapas", precio: 25, imagen: "https://i5-mx.walmartimages.com/asr/b4b46017-f753-4e85-ae05-1f627a4c6043.0fd1782eb5ab48552c95288ac14c12e5.jpeg?odnHeight=612&odnWidth=612&odnBg=FFFFFF" },
    { nombre: "Clips (estándar, jumbo, mariposa)", precio: 15, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFNpJ6y6_RM49lodC_CfyxBmgxmma1MX6pPcfiveO1LQ&s=10" },
    { nombre: "Chinches/pines", precio: 20, imagen: "https://m.media-amazon.com/images/I/715HZbFvAEL.jpg" },
    { nombre: "Notas de remisión", precio: 30, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFMoRXaHCFfU6WV4Ile_rKq6RI0kxa1elG2joy5-_klw&s=10" },
    { nombre: "Facturas", precio: 45, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvguKwIBKTTQ8j-pKiSgsoe_barpDhWOKAxi7ln5mW0A&s=10" },
    { nombre: "Agendas ejecutivas", precio: 160, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQzAAjBf-RVWCVvaoTOT3YG_5lVuuL4fIkLUQmVPnNHw&s=10" },
    { nombre: "Fechadores/sellos automáticos", precio: 140, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2sNDmaOR4u6klIpFViAQRBeeXshyWROTBJl83xlwDaQ&s=10" },
    { nombre: "Organizadores de escritorio", precio: 120, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7ABgHUeWDb2rcKcp2j9DZrl2oHdV2pW3Aw27Cy-MY-g&s=10" },
    { nombre: "Perforadoras (de 2 y 3 orificios)", precio: 95, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAzr5MUgP4eVv26ATRnVeryq1aMFmEAZexEbhmBwKWlw&s=10" },
    { nombre: "Tablas con clip para apoyar", precio: 65, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKfQ6hCrdZYVLez9guvCLaN6JFxqQGq6QsXRloloGlmg&s=10" },
    { nombre: "Tijeras de oficina y cúters (navajas)", precio: 40, imagen: "https://www.cuteshop.mx/wp-content/uploads/2025/08/Photoroom_20250807_135940.jpeg" }
];

let bolsa = JSON.parse(localStorage.getItem("bolsaPapeleria")) || [];

function guardarBolsa() {
    localStorage.setItem("bolsaPapeleria", JSON.stringify(bolsa));
}

function agregarALaBolsa(nombre, precio) {
    const existente = bolsa.find(item => item.nombre === nombre);
    if (existente) {
        existente.cantidad += 1;
    } else {
        bolsa.push({ nombre, precio, cantidad: 1 });
    }
    guardarBolsa();
    actualizarCarritoUI();
}

function cambiarCantidad(index, delta) {
    bolsa[index].cantidad += delta;
    if (bolsa[index].cantidad <= 0) {
        bolsa.splice(index, 1);
    }
    guardarBolsa();
    actualizarCarritoUI();
}

function eliminarDelBolsa(index) {
    bolsa.splice(index, 1);
    guardarBolsa();
    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    const lista = document.getElementById("lista-bolsa");
    const totalEl = document.getElementById("total-bolsa");
    const contadorEl = document.getElementById("contador-bolsa");
    if (!lista || !totalEl) return;

    lista.innerHTML = "";
    let total = 0;
    let totalArticulos = 0;

    if (bolsa.length === 0) {
        lista.innerHTML = "<p>vacía</p>";
    } else {
        bolsa.forEach((item, index) => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            totalArticulos += item.cantidad;

            const fila = document.createElement("div");
            fila.className = "item-bolsa";
            fila.innerHTML = `
                <div>
                    <strong>${item.nombre}</strong><br>
                    <span>$${item.precio} c/u — Subtotal: $${subtotal}</span>
                </div>
                <div class="controles-bolsa">
                    <button type="button" onclick="cambiarCantidad(${index}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button type="button" onclick="cambiarCantidad(${index}, 1)">+</button>
                    <button type="button" class="btn-eliminar" onclick="eliminarDelBolsa(${index})">X</button>
                </div>
            `;
            lista.appendChild(fila);
        });
    }

    totalEl.textContent = `$${total.toFixed(2)}`;
    if (contadorEl) contadorEl.textContent = totalArticulos;
}

function irAComprar() {
    if (bolsa.length === 0) {
        alert("Agrega al menos un artículo a la bolsa antes de comprar.");
        return;
    }
    window.location.href = "Comprar.html";
}

function cargarGaleria(listaProductos, idContenedor) {
    const contenedor = document.getElementById(idContenedor);
    if (!contenedor) return;

    listaProductos.forEach(item => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta-producto";

        const nombreSeguro = item.nombre.replace(/'/g, "\\'");
        tarjeta.innerHTML = `
            <img src="${item.imagen}" alt="${item.nombre}" onclick="abrirModal('${item.imagen}', '${nombreSeguro} - $${item.precio}')">
            <p>${item.nombre}</p>
            <p class="precio-producto">$${item.precio.toFixed(2)}</p>
            <button type="button" class="btn-agregar" onclick="agregarALaBolsa('${nombreSeguro}', ${item.precio})">Agregar a la bolsa</button>
        `;
        contenedor.appendChild(tarjeta);
    });
}

function abrirModal(rutaImagen, titulo) {
    const modal = document.getElementById("visor-modal");
    const imgGrande = document.getElementById("imagen-grande");
    const texto = document.getElementById("titulo-imagen");

    imgGrande.src = rutaImagen;
    texto.textContent = titulo;
    modal.style.display = "flex";
}

function cerrarModal() {
    document.getElementById("visor-modal").style.display = "none";
}

window.onload = function() {
    cargarGaleria(articulosEscolares, "galeria-escolares");
    cargarGaleria(articulosOficina, "galeria-oficina");
    actualizarCarritoUI();
};