import { DeporteService } from "../services/deporte-service.js";
import type { Deporte } from "../entities/deporte.js";

export class DeporteValidationError extends Error {}

type DatosDeporte = Pick<Deporte, "nombre" | "descripcion">;

export class DeporteBusiness {
  constructor(private readonly deporteService: DeporteService) {}

  obtenerTodos(): Deporte[] {
    return this.deporteService.obtenerTodos();
  }

  obtenerPorId(id: number): Deporte | undefined {
    return this.deporteService.obtenerPorId(id);
  }

  crear(input: unknown): Deporte {
    return this.deporteService.crear(this.validarDatos(input));
  }

  actualizar(id: number, input: unknown): Deporte | undefined {
    return this.deporteService.actualizar(id, this.validarDatos(input));
  }

  eliminar(id: number): boolean {
    return this.deporteService.eliminar(id);
  }

  private validarDatos(input: unknown): DatosDeporte {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
      throw new DeporteValidationError("El cuerpo de la solicitud debe ser un objeto.");
    }

    const datos = input as Record<string, unknown>;
    if (typeof datos.nombre !== "string" || typeof datos.descripcion !== "string") {
      throw new DeporteValidationError(
        "El nombre y la descripción deben ser cadenas de texto.",
      );
    }

    const nombre = datos.nombre.trim();
    const descripcion = datos.descripcion.trim();
    if (!nombre || !descripcion) {
      throw new DeporteValidationError(
        "El nombre y la descripción del deporte son obligatorios.",
      );
    }

    return { nombre, descripcion };
  }
}
