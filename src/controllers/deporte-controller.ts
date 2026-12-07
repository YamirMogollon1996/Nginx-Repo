import type { RequestHandler, Response } from "express";
import {
  DeporteBusiness,
  DeporteValidationError,
} from "../business/deporte-business.js";

export class DeporteController {
  constructor(private readonly deporteBusiness: DeporteBusiness) {}

  obtenerTodos: RequestHandler = (_req, res) => {
    return res.json(this.deporteBusiness.obtenerTodos());
  };

  obtenerPorId: RequestHandler = (req, res) => {
    const id = this.obtenerId(req.params.id);
    if (id === undefined) {
      return res.status(400).json({ error: "El id debe ser un entero positivo." });
    }

    const deporte = this.deporteBusiness.obtenerPorId(id);
    if (!deporte) {
      return res.status(404).json({ error: "Deporte no encontrado." });
    }

    return res.json(deporte);
  };

  crear: RequestHandler = (req, res) => {
    try {
      const deporte = this.deporteBusiness.crear(req.body);
      return res.status(201).json(deporte);
    } catch (error) {
      return this.responderErrorValidacion(error, res);
    }
  };

  actualizar: RequestHandler = (req, res) => {
    const id = this.obtenerId(req.params.id);
    if (id === undefined) {
      return res.status(400).json({ error: "El id debe ser un entero positivo." });
    }

    try {
      const deporte = this.deporteBusiness.actualizar(id, req.body);
      if (!deporte) {
        return res.status(404).json({ error: "Deporte no encontrado." });
      }

      return res.json(deporte);
    } catch (error) {
      return this.responderErrorValidacion(error, res);
    }
  };

  eliminar: RequestHandler = (req, res) => {
    const id = this.obtenerId(req.params.id);
    if (id === undefined) {
      return res.status(400).json({ error: "El id debe ser un entero positivo." });
    }

    if (!this.deporteBusiness.eliminar(id)) {
      return res.status(404).json({ error: "Deporte no encontrado." });
    }

    return res.status(204).end();
  };

  private obtenerId(value: string | string[] | undefined): number | undefined {
    if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) {
      return undefined;
    }

    const id = Number(value);
    return Number.isSafeInteger(id) ? id : undefined;
  }

  private responderErrorValidacion(error: unknown, res: Response): Response {
    if (error instanceof DeporteValidationError) {
      return res.status(400).json({ error: error.message });
    }

    throw error;
  }
}
