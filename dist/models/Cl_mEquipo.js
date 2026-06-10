export default class Cl_mEquipo {
    id;
    laboratorio;
    meson;
    puesto;
    marca;
    procesador;
    memoria;
    estado;
    observaciones;
    constructor({ id = 0, laboratorio, meson, puesto, marca, procesador, memoria, estado = "activo", observaciones = "", }) {
        this.id = id;
        this.laboratorio = laboratorio;
        this.meson = meson;
        this.puesto = puesto;
        this.marca = marca;
        this.procesador = procesador;
        this.memoria = memoria;
        this.estado = estado;
        this.observaciones = observaciones;
    }
}
//# sourceMappingURL=Cl_mEquipo.js.map