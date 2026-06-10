export default class Cl_mLaboratorio {
    equipos;
    constructor() {
        this.equipos = [];
    }
    agregarEquipo(equipo) {
        this.equipos.push(equipo);
    }
    filtrarEquipos({ laboratorio, procesador, memoria, estado, }) {
        return this.equipos.filter((eq) => {
            let cumple = true;
            if (laboratorio && eq.laboratorio !== laboratorio)
                cumple = false;
            if (procesador && !eq.procesador.toLowerCase().includes(procesador.toLowerCase()))
                cumple = false;
            if (memoria && eq.memoria !== memoria)
                cumple = false;
            if (estado && eq.estado !== estado)
                cumple = false;
            return cumple;
        });
    }
    porcentajeEquiposDañados(laboratorio) {
        const equiposLab = this.equipos.filter(eq => eq.laboratorio === laboratorio);
        if (equiposLab.length === 0)
            return 0;
        const dañados = equiposLab.filter(eq => eq.estado === "en mantenimiento");
        return (dañados.length / equiposLab.length) * 100;
    }
}
//# sourceMappingURL=Cl_mLaboratorio.js.map