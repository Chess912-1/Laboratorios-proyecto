export default class Cl_vTecnicos {
    controlador = null;
    inLaboratorio;
    inMeson;
    inPuesto;
    inMarca;
    inProcesador;
    inMemoria;
    inEstado;
    inObservaciones;
    btnGuardar;
    slFiltroLab;
    slFiltroEstado;
    tbEquipos;
    lblPorcentaje;
    lstObservaciones;
    constructor() {
        this.inLaboratorio = document.getElementById("tech_inLaboratorio");
        this.inMeson = document.getElementById("tech_inMeson");
        this.inPuesto = document.getElementById("tech_inPuesto");
        this.inMarca = document.getElementById("tech_inMarca");
        this.inProcesador = document.getElementById("tech_inProcesador");
        this.inMemoria = document.getElementById("tech_inMemoria");
        this.inEstado = document.getElementById("tech_inEstado");
        this.inObservaciones = document.getElementById("tech_inObservaciones");
        this.btnGuardar = document.getElementById("tech_btnGuardar");
        this.slFiltroLab = document.getElementById("tech_slFiltroLab");
        this.slFiltroEstado = document.getElementById("tech_slFiltroEstado");
        this.tbEquipos = document.getElementById("tech_tbEquipos");
        this.lblPorcentaje = document.getElementById("tech_lblPorcentaje");
        this.lstObservaciones = document.getElementById("tech_lstObservaciones");
        this.btnGuardar.addEventListener("click", () => this.controlador?.guardarEquipo());
        this.slFiltroLab.addEventListener("change", () => this.controlador?.aplicarFiltros());
        this.slFiltroEstado.addEventListener("change", () => this.controlador?.aplicarFiltros());
    }
    setControlador(c) {
        this.controlador = c;
    }
    getDatosFormulario() {
        return {
            laboratorio: this.inLaboratorio.value,
            meson: this.inMeson.value,
            puesto: this.inPuesto.value,
            marca: this.inMarca.value,
            procesador: this.inProcesador.value,
            memoria: this.inMemoria.value,
            estado: this.inEstado.value,
            observaciones: this.inObservaciones.value,
        };
    }
    limpiarFormulario() {
        this.inMeson.value = "";
        this.inPuesto.value = "";
        this.inMarca.value = "";
        this.inProcesador.value = "";
        this.inObservaciones.value = "";
    }
    getFiltros() {
        return {
            laboratorio: this.slFiltroLab.value || undefined,
            estado: this.slFiltroEstado.value || undefined,
        };
    }
    renderEquipos(equipos) {
        this.tbEquipos.innerHTML = "";
        if (equipos.length === 0) {
            this.tbEquipos.innerHTML = `<tr><td colspan="5" style="text-align: center;">No hay equipos en inventario.</td></tr>`;
            return;
        }
        equipos.forEach((eq) => {
            const tr = document.createElement("tr");
            let claseBadge = "";
            if (eq.estado === "activo")
                claseBadge = "activo";
            else if (eq.estado === "reportado")
                claseBadge = "reportado";
            else
                claseBadge = "mantenimiento";
            tr.innerHTML = `
        <td>${eq.id}</td>
        <td>${eq.laboratorio}<br><small style="color: #a0aab2">Mesón ${eq.meson} - Puesto ${eq.puesto}</small></td>
        <td>${eq.marca}<br><small style="color: #a0aab2">${eq.procesador} | ${eq.memoria}</small></td>
        <td><span class="badge ${claseBadge}">${eq.estado.toUpperCase()}</span></td>
        <td>
          
          <select class="select-estado" data-id="${eq.id}">
            <option value="activo" ${eq.estado === "activo" ? "selected" : ""}>Activo</option>
            <option value="reportado" ${eq.estado === "reportado" ? "selected" : ""}>Reportado</option>
            <option value="en mantenimiento" ${eq.estado === "en mantenimiento" ? "selected" : ""}>En Mantenimiento</option>
          </select>
        </td>
      `;
            this.tbEquipos.appendChild(tr);
        });
        const selects = this.tbEquipos.querySelectorAll(".select-estado");
        selects.forEach((sel) => {
            sel.addEventListener("change", (e) => {
                const selectElement = e.target;
                const id = selectElement.dataset.id;
                const nuevoEstado = selectElement.value;
                if (id && nuevoEstado) {
                    this.controlador?.cambiarEstado(Number(id), nuevoEstado);
                }
            });
        });
    }
    renderInfoExtra(porcentaje, equipos) {
        this.lblPorcentaje.textContent = porcentaje.toFixed(2);
        this.lstObservaciones.innerHTML = "";
        const obsList = equipos.filter(eq => eq.observaciones && eq.observaciones.trim() !== "");
        if (obsList.length === 0) {
            this.lstObservaciones.innerHTML = "<li>No hay observaciones.</li>";
        }
        else {
            obsList.forEach(eq => {
                const li = document.createElement("li");
                li.textContent = `[ID: ${eq.id} - ${eq.laboratorio}] ${eq.marca}: ${eq.observaciones}`;
                this.lstObservaciones.appendChild(li);
            });
        }
    }
}
//# sourceMappingURL=Cl_vTecnicos.js.map