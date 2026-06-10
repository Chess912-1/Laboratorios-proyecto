import Cl_mEquipo from "./Cl_mEquipo.js";

export default class Cl_mLaboratorio {
  equipos: Cl_mEquipo[];

  constructor() {
    this.equipos = [];
  }

  agregarEquipo(equipo: Cl_mEquipo) {
    this.equipos.push(equipo);
  }

  filtrarEquipos({
    laboratorio,
    procesador,
    memoria,
    estado,
  }: {
    laboratorio?: string;
    procesador?: string;
    memoria?: string;
    estado?: string;
  }): Cl_mEquipo[] {
    return this.equipos.filter((eq) => {
      let cumple = true;
      if (laboratorio && eq.laboratorio !== laboratorio) cumple = false;
      if (procesador && !eq.procesador.toLowerCase().includes(procesador.toLowerCase())) cumple = false;
      if (memoria && eq.memoria !== memoria) cumple = false;
      if (estado && eq.estado !== estado) cumple = false;
      return cumple;
    });
  }

  porcentajeEquiposDañados(laboratorio: string): number {
    const equiposLab = this.equipos.filter(eq => eq.laboratorio === laboratorio);
    if (equiposLab.length === 0) return 0;
    const dañados = equiposLab.filter(eq => eq.estado === "en mantenimiento");
    return (dañados.length / equiposLab.length) * 100;
  }
}
