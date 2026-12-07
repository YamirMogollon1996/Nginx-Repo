export class Deporte {
  constructor(
    public readonly id: number,
    public readonly nombre: string,
    public readonly descripcion: string,
  ) {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("El id del deporte debe ser un entero positivo.");
    }

    if (!nombre.trim()) {
      throw new Error("El nombre del deporte es obligatorio.");
    }

    if (!descripcion.trim()) {
      throw new Error("La descripción del deporte es obligatoria.");
    }
  }
}
