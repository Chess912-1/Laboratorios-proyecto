import Cl_sEquipos from "../services/Cl_sEquipos.js";
import Cl_mLaboratorio from "../models/Cl_mLaboratorio.js";
export default class Cl_cUsuarios {
    vista;
    laboratorio;
    constructor(vista) {
        this.vista = vista;
        this.vista.setControlador(this);
        this.laboratorio = new Cl_mLaboratorio();
        this.cargarEquipos();
    }
    async cargarEquipos() {
        this.vista.tbEquipos.innerHTML = `<tr><td colspan="5" style="text-align: center;">Cargando equipos...</td></tr>`;
        const equipos = await Cl_sEquipos.leerEquipos();
        this.laboratorio.equipos = equipos;
        this.aplicarFiltros();
    }
    aplicarFiltros() {
        const filtros = this.vista.getFiltros();
        const filtrados = this.laboratorio.filtrarEquipos(filtros);
        this.vista.renderEquipos(filtrados);
        let porcentaje = 0;
        if (filtros.laboratorio) {
            porcentaje = this.laboratorio.porcentajeEquiposDañados(filtros.laboratorio);
        }
        else {
            const danados = filtrados.filter(eq => eq.estado === "en mantenimiento").length;
            porcentaje = filtrados.length ? (danados / filtrados.length) * 100 : 0;
        }
        this.vista.renderInfoExtra(porcentaje, filtrados);
    }
    async reportarFalla(id) {
        if (confirm("¿Estás seguro de reportar falla en este equipo?")) {
            const exito = await Cl_sEquipos.modificarEstado(id, "reportado");
            if (exito) {
                alert("Equipo reportado exitosamente.");
                this.cargarEquipos();
            }
            else {
                alert("Hubo un error al reportar el equipo.");
            }
        }
    }
}
//# sourceMappingURL=Cl_cUsuarios.js.map