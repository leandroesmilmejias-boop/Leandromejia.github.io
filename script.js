let estado = document.getElementById("estado");
let lista = document.getElementById("listaHistorial");

function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(sec => {
        sec.classList.remove("activa");
    });
    document.getElementById(id).classList.add("activa");
}

let datos = [];
let etiquetas = [];

const ctx = document.getElementById('grafica').getContext('2d');

const grafica = new Chart(ctx, {
    type: 'line',
    data: {
        labels: etiquetas,
        datasets: [{
            label: 'Nivel de Vapor',
            data: datos,
            borderColor: 'red',
            borderWidth: 2
        }]
    }
});

function simularDeteccion() {

    let valor = Math.floor(Math.random() * 500);
    datos.push(valor);
    etiquetas.push(new Date().toLocaleTimeString());

    if (datos.length > 10) {
        datos.shift();
        etiquetas.shift();
    }

    grafica.update();

    if (valor > 300) {
        estado.innerText = "⚠ VAPOR DETECTADO";
        document.body.style.background = "#330000";

        let item = document.createElement("li");
        item.innerText = "Vapor detectado a las " + new Date().toLocaleTimeString();
        lista.appendChild(item);
    } else {
        estado.innerText = "Sistema Activo - Sin Vapor";
        document.body.style.background = "#111";
    }
}

setInterval(simularDeteccion, 3000);
