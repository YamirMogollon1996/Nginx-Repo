import { Deporte } from "../entities/deporte.js";

type DatosDeporte = Pick<Deporte, "nombre" | "descripcion">;

export class DeporteService {
  private readonly deportes: Deporte[] = [];
  private siguienteId = 1;

  obtenerTodos(): Deporte[] {
    return [...this.deportes];
  }

  obtenerPorId(id: number): Deporte | undefined {
    return this.deportes.find((deporte) => deporte.id === id);
  }

  crear(datos: DatosDeporte): Deporte {
    const deporte = new Deporte(this.siguienteId, datos.nombre, datos.descripcion);
    this.deportes.push(deporte);
    this.siguienteId += 1;
    return deporte;
  }

  actualizar(id: number, datos: DatosDeporte): Deporte | undefined {
    const indice = this.deportes.findIndex((deporte) => deporte.id === id);
    if (indice === -1) {
      return undefined;
    }

    const deporte = new Deporte(id, datos.nombre, datos.descripcion);
    this.deportes[indice] = deporte;
    return deporte;
  }

  eliminar(id: number): boolean {
    const indice = this.deportes.findIndex((deporte) => deporte.id === id);
    if (indice === -1) {
      return false;
    }

    this.deportes.splice(indice, 1);
    return true;
  }
}
