export default class Cl_mEquipo {
  id: number;
  laboratorio: string;
  meson: string;
  puesto: string;
  marca: string;
  procesador: string;
  memoria: string;
  estado: string; 
  observaciones: string;

  constructor({
    id = 0,
    laboratorio,
    meson,
    puesto,
    marca,
    procesador,
    memoria,
    estado = "activo",
    observaciones = "",
  }: {
    id?: number;
    laboratorio: string;
    meson: string;
    puesto: string;
    marca: string;
    procesador: string;
    memoria: string;
    estado?: string;
    observaciones?: string;
  }) {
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
