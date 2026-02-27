const historialCotizaciones = [];
let cotizacionActual = null;

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btnCalcular");
    const selectTipo = document.getElementById("tipoFurgon");
    
    btn.addEventListener("click", () => {
      alert("Funciona");
  
    if (!btn || !selectTipo) {
      console.error("Botón o select no encontrados");
      return;
    }

    btn.addEventListener("click", () => {
      const tipo = selectTipo.value;
  
      let base = 0;
      let nombreTipo = "";
  
      switch (tipo) {
        case "seco":
          base = 12000000;
          nombreTipo = "Furgón seco";
          break;
        case "refrigerado":
          base = 17000000;
          nombreTipo = "Furgón refrigerado";
          break;
        case "especial":
          base = 22000000;
          nombreTipo = "Furgón especial";
          break;
        default:
          alert("Seleccione un tipo de furgón");
          return;
      }
  
      const iva = base * 0.19;
      const total = base + iva;

      cotizacionActual = {
        cliente: document.getElementById("cliente").value,
        tipo: nombreTipo,
        base,
        iva,
        total,
        estado: "Pendiente",
        motivo: "",
        fecha: new Date().toLocaleString()
      };      
  
      document.getElementById("resTipo").textContent = nombreTipo;
      document.getElementById("resBase").textContent = `$${base.toLocaleString("es-CO")}`;
      document.getElementById("resIva").textContent = `$${iva.toLocaleString("es-CO")}`;
      document.getElementById("resTotal").textContent = `$${total.toLocaleString("es-CO")}`;
  
      document
        .getElementById("resumenCotizacion")
        .classList.remove("hidden");
    });
    document.addEventListener("click", (e) => {

        // APROBAR
        if (e.target && e.target.id === "btnAprobar") {

        if (!cotizacionActual) {
            alert("No hay cotización para aprobar");
            return;
        }

        if (cotizacionActual.estado === "Aprobada") {
            alert("Esta cotización ya fue aprobada");
            return;
          }
  
    const estado = document.getElementById("estadoCotizacion");
  
    estado.textContent = "Cotización aprobada";
    estado.className = "estado estado-aprobado";
  
    cotizacionActual.estado = "Aprobada";
  
    historialCotizaciones.push({ ...cotizacionActual });
  
    console.log("Historial:", historialCotizaciones);
  }  
      
        // VOLVER
        if (e.target && e.target.id === "btnVolver") {
          document
            .getElementById("resumenCotizacion")
            .classList.add("hidden");
        }
      
      });
      
      document.addEventListener("click", (e) => {

        // Abrir modal
        if (e.target.id === "btnRechazar") {
          document.getElementById("modalRechazo").classList.remove("hidden");
        }
      
        // Cancelar rechazo
        if (e.target.id === "cancelarRechazo") {
          document.getElementById("modalRechazo").classList.add("hidden");
        }
      
        // Confirmar rechazo
        if (e.target.id === "confirmarRechazo") {
          const motivo = document.getElementById("motivoRechazo").value.trim();
          const estado = document.getElementById("estadoCotizacion");
      
          if (motivo === "") {
            alert("Debe ingresar un motivo de rechazo");
            return;
          }
      
          estado.textContent = `Cotización rechazada: ${motivo}`;
          estado.className = "estado estado-rechazado";
      
          document.getElementById("modalRechazo").classList.add("hidden");
        }
        function renderHistorial() {
          const tbody = document.getElementById("tablaHistorial");
          tbody.innerHTML = "";
        
          historialCotizaciones.forEach(cot => {
            const tr = document.createElement("tr");
        
            tr.innerHTML = `
              <td>${cot.fecha}</td>
              <td>${cot.cliente}</td>
              <td>${cot.tipo}</td>
              <td>$${cot.total.toLocaleString()}</td>
              <td class="estado-${cot.estado.toLowerCase()}">
                ${cot.estado}
              </td>
            `;
        
            tbody.appendChild(tr);
          });
        }
      
      });

      
      
      
  });


        