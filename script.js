const imagenes = {
  "Ropa": [
    {nombre: "Camiseta", url: "https://i.pinimg.com/1200x/30/d0/4c/30d04c44dd5c4d1fa34d62b5df2acddb.jpg"},
    {nombre: "Jeans", url: "https://i.pinimg.com/736x/dd/1e/df/dd1edf2029006032556cce24b136558e.jpg"}
  ],
  "Juguetes": [
    {nombre: "Oso de peluche", url: "https://i.pinimg.com/736x/9a/85/d8/9a85d858128d52ab706abee82dd98232.jpg"},
    {nombre: "Pelota", url: "https://i.pinimg.com/736x/13/02/f5/1302f57b0b672c180dd5563b6fc5bc6e.jpg"}
  ],
  "Libros": [
    {nombre: "Libro ilustrado", url: "https://i.pinimg.com/1200x/76/a3/b0/76a3b07154cb6c9af293c21ee466b52a.jpg"},
    {nombre: "Novela", url: "https://i.pinimg.com/736x/7d/45/50/7d4550c5c43f74ebc016668981f713f4.jpg"}
  ],
  "Accesorios": [
    {nombre: "Collar", url: "https://i.pinimg.com/1200x/1f/d6/f2/1fd6f24c1cef2415be9988ce15d13d61.jpg"},
    {nombre: "Reloj", url: "https://i.pinimg.com/1200x/ec/7a/fa/ec7afa0c3b0a9a7344c6a9e67c395292.jpg"}
  ]
};

function inicio() {
  document.getElementById("simulador").innerHTML = `
    <p>Escanea el código QR para acceder al catálogo:</p>
    <div class="qr"><div class="scanner"></div></div>
    <button onclick="mostrarCategorias()">Escanear QR</button>
  `;
}

function mostrarCategorias() {
  document.getElementById("simulador").innerHTML = `
    <p>Selecciona la categoría del objeto:</p>
    <select id="categoria">
      <option value="Ropa">Ropa</option>
      <option value="Juguetes">Juguetes</option>
      <option value="Libros">Libros</option>
      <option value="Accesorios">Accesorios</option>
    </select>
    <br>
    <button onclick="analizarObjeto()">Depositar</button>
  `;
}

function analizarObjeto() {
  const categoria = document.getElementById("categoria").value;
  const probabilidad = Math.random();
  if (probabilidad <= 0.7) {
    let catalogoImgs = "";
    for (let cat in imagenes) {
      catalogoImgs += `<h3>${cat}</h3>`;
      catalogoImgs += imagenes[cat].map(obj => 
        `<div>
          <img src="${obj.url}" alt="${obj.nombre}" onclick="elegirObjeto('${obj.nombre}')">
          <p>${obj.nombre}</p>
        </div>`
      ).join("");
    }
    document.getElementById("simulador").innerHTML = `
      <p>✅ El objeto está en buen estado</p>
      <p>Se otorga un crédito equivalente a cualquier objeto de la máquina</p>
      <p>Catálogo disponible en todas las categorías (haz clic en el objeto que quieras):</p>
      ${catalogoImgs}
    `;
  } else {
    inicio(); // vuelve al inicio si se rechaza
  }
}

function elegirObjeto(nombre) {
  document.getElementById("simulador").innerHTML = `
    <p>🎁 Has elegido: <strong>${nombre}</strong></p>
    <p>La máquina entrega el artículo</p>
    <p>FIN</p>
    <button onclick="inicio()">Volver al inicio</button>
  `;
}

// Mostrar inicio al cargar
inicio();
