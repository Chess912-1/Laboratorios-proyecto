import Cl_sEquipos from "../services/Cl_sEquipos.js";
import Cl_mLaboratorio from "../models/Cl_mLaboratorio.js";
import Cl_mEquipo from "../models/Cl_mEquipo.js";
export default class Cl_cTecnicos {
    vista;
    laboratorio;
    constructor(vista) {
        this.vista = vista;
        this.vista.setControlador(this);
        this.laboratorio = new Cl_mLaboratorio();
        this.cargarEquipos();
    }
    async cargarEquipos() {
        this.vista.tbEquipos.innerHTML = `<tr><td colspan="5" style="text-align: center;">Cargando inventario...</td></tr>`;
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
    async guardarEquipo() {
        const datos = this.vista.getDatosFormulario();
        if (!datos.meson || !datos.puesto || !datos.marca) {
            alert("Por favor complete los campos obligatorios (mesón, puesto, marca).");
            return;
        }
        const nuevoEquipo = new Cl_mEquipo({
            laboratorio: datos.laboratorio,
            meson: datos.meson,
            puesto: datos.puesto,
            marca: datos.marca,
            procesador: datos.procesador,
            memoria: datos.memoria,
            estado: datos.estado,
            observaciones: datos.observaciones
        });
        const exito = await Cl_sEquipos.agregarEquipo(nuevoEquipo);
        if (exito) {
            alert("Equipo registrado exitosamente");
            this.vista.limpiarFormulario();
            this.cargarEquipos();
        }
        else {
            alert("Hubo un error al registrar el equipo");
        }
    }
    async cambiarEstado(id, nuevoEstado) {
        const exito = await Cl_sEquipos.modificarEstado(id, nuevoEstado);
        if (exito) {
            this.cargarEquipos();
        }
        else {
            alert("Hubo un error al cambiar el estado");
            this.cargarEquipos();
        }
    }
}
//# sourceMappingURL=Cl_cTecnicos.js.map