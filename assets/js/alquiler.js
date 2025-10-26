import propiedades_alquiler from "./propiedades_alquiler.js";

function alquiler() {
  console.log("alquiler");
  let listaAlquiler = "";
  let puedeFumar = "";
  let iconoFumar = "";
  let textoFumar = "";
  let puedeMascota = "";
  let iconoMascota = "";
  let textoMascota = "";
  let divCardAlquiler = document.querySelector("#contenedorCardsAlquiler");
  for (let propiedadAlquiler of propiedades_alquiler) {
    if (propiedadAlquiler.smoke == false) {
      puedeFumar = "text-danger";
      iconoFumar = "fas fa-smoking-ban";
      textoFumar = "No se permite fumar";
    } else {
      puedeFumar = "text-success";
      iconoFumar = "fas fa-smoking";
      textoFumar = "Permitido fumar";
    }
    if (propiedadAlquiler.pets == false) {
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
            <img src="${propiedadAlquiler.src}"
                class="card-img-top" alt="Imagen del departamento" />
            <div class="card-body">
                <h5 class="card-title">
                    ${propiedadAlquiler.nombre}
                </h5>
                <p class="card-text">
                    ${propiedadAlquiler.descripcion}
                </p>
                <p>
                    <i class="fas fa-map-marker-alt"></i> ${propiedadAlquiler.ubicacion}
                </p>
                <p>
                    <i class="fas fa-bed"></i> ${propiedadAlquiler.habitaciones} Habitaciones |
                    <i class="fas fa-bath"></i> ${propiedadAlquiler.banos} Baños
                </p>
                <p><i class="fas fa-dollar-sign"></i> ${propiedadAlquiler.costo}</p>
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
};

alquiler();