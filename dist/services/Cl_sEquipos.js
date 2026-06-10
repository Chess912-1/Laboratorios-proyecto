import Cl_sProyecto from "./Cl_sProyecto.js";
import Cl_mEquipo from "../models/Cl_mEquipo.js";
export default class Cl_sEquipos extends Cl_sProyecto {
    static async leerEquipos() {
        const respuesta = await this.getAll();
        if (respuesta.ok) {
            return respuesta.data.map((item) => new Cl_mEquipo(item));
        }
        return [];
    }
    static async agregarEquipo(equipo) {
        const respuesta = await this.agregar(equipo);
        return respuesta.ok;
    }
    static async modificarEstado(id, nuevoEstado) {
        const respuesta = await this.modificar(id, { estado: nuevoEstado }, "id");
        return respuesta.ok;
    }
}
//# sourceMappingURL=Cl_sEquipos.js.map