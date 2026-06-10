import Cl_cUsuarios from "../controllers/Cl_cUsuarios.js";
import Cl_mEquipo from "../models/Cl_mEquipo.js";

export default class Cl_vUsuarios {
  controlador: Cl_cUsuarios | null = null;
  slLaboratorio: HTMLSelectElement;
  inProcesador: HTMLInputElement;
  slMemoria: HTMLSelectElement;
  tbEquipos: HTMLTableSectionElement;
  lblPorcentaje: HTMLSpanElement;
  lstObservaciones: HTMLUListElement;

  constructor() {
    this.slLaboratorio = document.getElementById("user_slLaboratorio") as HTMLSelectElement;
    this.inProcesador = document.getElementById("user_inProcesador") as HTMLInputElement;
    this.slMemoria = document.getElementById("user_slMemoria") as HTMLSelectElement;
    this.tbEquipos = document.getElementById("user_tbEquipos") as HTMLTableSectionElement;
    this.lblPorcentaje = document.getElementById("user_lblPorcentaje") as HTMLSpanElement;
    this.lstObservaciones = document.getElementById("user_lstObservaciones") as HTMLUListElement;

    this.slLaboratorio.addEventListener("change", () => this.controlador?.aplicarFiltros());
    this.inProcesador.addEventListener("input", () => this.controlador?.aplicarFiltros());
    this.slMemoria.addEventListener("change", () => this.controlador?.aplicarFiltros());
  }

  setControlador(c: Cl_cUsuarios) {
    this.controlador = c;
  }

  getFiltros() {
    return {
      laboratorio: this.slLaboratorio.value || undefined,
      procesador: this.inProcesador.value || undefined,
      memoria: this.slMemoria.value || undefined,
    };
  }

  renderEquipos(equipos: Cl_mEquipo[]) {
    this.tbEquipos.innerHTML = "";
    if (equipos.length === 0) {
      this.tbEquipos.innerHTML = `<tr><td colspan="5" style="text-align: center;">No hay equipos que coincidan.</td></tr>`;
      return;
    }

    equipos.forEach((eq) => {
      const tr = document.createElement("tr");

      let claseBadge = "";
      if (eq.estado === "activo") claseBadge = "activo";
      else if (eq.estado === "reportado") claseBadge = "reportado";
      else claseBadge = "mantenimiento";

      tr.innerHTML = `
        <td>${eq.laboratorio}</td>
        <td>Mesón ${eq.meson} - Puesto ${eq.puesto}</td>
        <td>${eq.marca} | ${eq.procesador} | ${eq.memoria}</td>
        <td><span class="badge ${claseBadge}">${eq.estado.toUpperCase()}</span></td>
        <td>
          ${eq.estado === "activo" ? `<button class="danger btn-reportar" data-id="${eq.id}">Reportar Falla</button>` : `<span style="font-size: 0.8rem; color: #a0aab2;">No disponible</span>`}
        </td>
      `;
      this.tbEquipos.appendChild(tr);
    });

    const btns = this.tbEquipos.querySelectorAll(".btn-reportar");
    btns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = (e.target as HTMLButtonElement).dataset.id;
        if (id) {
          this.controlador?.reportarFalla(Number(id));
        }
      });
    });
  }

  renderInfoExtra(porcentaje: number, equipos: Cl_mEquipo[]) {
    this.lblPorcentaje.textContent = porcentaje.toFixed(2);
    this.lstObservaciones.innerHTML = "";
    
    const obsList = equipos.filter(eq => eq.observaciones && eq.observaciones.trim() !== "");
    if (obsList.length === 0) {
      this.lstObservaciones.innerHTML = "<li>No hay observaciones.</li>";
    } else {
      obsList.forEach(eq => {
        const li = document.createElement("li");
        li.textContent = `[ID: ${eq.id} - ${eq.laboratorio}] ${eq.marca}: ${eq.observaciones}`;
        this.lstObservaciones.appendChild(li);
      });
    }
  }
}
