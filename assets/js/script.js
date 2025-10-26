import propiedades_venta from "./propiedades_ventas.js";
import propiedades_alquiler from "./propiedades_alquiler.js";

function ventas() {
  let listaVentas = "";
  let puedeFumar = "";
  let iconoFumar = "";
  let textoFumar = "";
  let puedeMascota = "";
  let iconoMascota = "";
  let textoMascota = "";
  let divCardVentas = document.querySelector("#contenedorCardsVentas");
  for (let i = 0; i < 3; i++) {
    if (propiedades_venta[i].smoke == false) {
      puedeFumar = "text-danger";
      iconoFumar = "fas fa-smoking-ban";
      textoFumar = "No se permite fumar";
    } else {
      puedeFumar = "text-success";
      iconoFumar = "fas fa-smoking";
      textoFumar = "Permitido fumar";
    }
    if (propiedades_venta[i].pets == false) {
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
            <img src="${propiedades_venta[i].src}"
                class="card-img-top" alt="Imagen del departamento" />
            <div class="card-body">
                <h5 class="card-title">
                    ${propiedades_venta[i].nombre}
                </h5>
                <p class="card-text">
                    ${propiedades_venta[i].descripcion}
                </p>
                <p>
                    <i class="fas fa-map-marker-alt"></i> ${propiedades_venta[i].ubicacion}
                </p>
                <p>
                    <i class="fas fa-bed"></i> ${propiedades_venta[i].habitaciones} Habitaciones |
                    <i class="fas fa-bath"></i> ${propiedades_venta[i].banos} Baños
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propiedades_venta[i].costo}</p>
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
}

function alquiler() {
  let listaAlquiler = "";
  let puedeFumar = "";
  let iconoFumar = "";
  let textoFumar = "";
  let puedeMascota = "";
  let iconoMascota = "";
  let textoMascota = "";
  let divCardAlquiler = document.querySelector("#contenedorCardsAlquiler");
  for (let i = 0; i < 3; i++) {
    if (propiedades_alquiler[i].smoke == false) {
      puedeFumar = "text-danger";
      iconoFumar = "fas fa-smoking-ban";
      textoFumar = "No se permite fumar";
    } else {
      puedeFumar = "text-success";
      iconoFumar = "fas fa-smoking";
      textoFumar = "Permitido fumar";
    }
    if (propiedades_alquiler[i].pets == false) {
      puedeMascota = "text-danger";
      iconoMascota = "fas fa-ban";
      textoMascota = "No se permiten mascotas";
    } else {
      puedeMascota = "text-success";
      iconoMascota = "fas fa-paw";
      textoMascota = "Mascotas permitidas";
    }
    listaAlquiler += `
    <div class="col-md-4 mb-4">
        <div class="card">
            <img src="${propiedades_alquiler[i].src}"
                class="card-img-top" alt="Imagen del departamento" />
            <div class="card-body">
                <h5 class="card-title">
                    ${propiedades_alquiler[i].nombre}
                </h5>
                <p class="card-text">
                    ${propiedades_alquiler[i].descripcion}
                </p>
                <p>
                    <i class="fas fa-map-marker-alt"></i> ${propiedades_alquiler[i].ubicacion}
                </p>
                <p>
                    <i class="fas fa-bed"></i> ${propiedades_alquiler[i].habitaciones} Habitaciones |
                    <i class="fas fa-bath"></i> ${propiedades_alquiler[i].banos} Baños
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propiedades_alquiler[i].costo}</p>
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
    divCardAlquiler.innerHTML = listaAlquiler;
  }
}

ventas();
alquiler();
