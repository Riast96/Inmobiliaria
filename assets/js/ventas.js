import propiedades_venta from "./propiedades_ventas.js";

function ventas() {
  let listaVentas = "";
  let puedeFumar = "";
  let iconoFumar = "";
  let textoFumar = "";
  let puedeMascota = "";
  let iconoMascota = "";
  let textoMascota = "";
  let divCardVentas = document.querySelector("#contenedorCardsVentas");
  for (let propiedadVentas of propiedades_venta) {
    if (propiedadVentas.smoke == false) {
      puedeFumar = "text-danger";
      iconoFumar = "fas fa-smoking-ban";
      textoFumar = "No se permite fumar";
    } else {
      puedeFumar = "text-success";
      iconoFumar = "fas fa-smoking";
      textoFumar = "Permitido fumar";
    }
    if (propiedadVentas.pets == false) {
      puedeMascota = "text-danger";
      iconoMascota = "fas fa-ban";
      textoMascota = "No se permiten mascotas";
    } else {
      puedeMascota = "text-success";
      iconoMascota = "fas fa-paw";
      textoMascota = "Mascotas permitidas";
    }
    listaVentas += `
    <div class="col-md-4 mb-4">
        <div class="card">
            <img src="${propiedadVentas.src}"
                class="card-img-top" alt="Imagen del departamento" />
            <div class="card-body">
                <h5 class="card-title">
                    ${propiedadVentas.nombre}
                </h5>
                <p class="card-text">
                    ${propiedadVentas.descripcion}
                </p>
                <p>
                    <i class="fas fa-map-marker-alt"></i> ${propiedadVentas.ubicacion}
                </p>
                <p>
                    <i class="fas fa-bed"></i> ${propiedadVentas.habitaciones} Habitaciones |
                    <i class="fas fa-bath"></i> ${propiedadVentas.banos} Baños
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propiedadVentas.costo}</p>
                <p class=${puedeFumar}>
                    <i class="${iconoFumar}"></i> ${textoFumar}
                </p>
                <p class=${puedeMascota}>
                    <i class="${iconoMascota}"></i> ${textoMascota}
                </p>
            </div>
        </div>
    </div>
    `;
    divCardVentas.innerHTML = listaVentas;
  }
};

ventas();