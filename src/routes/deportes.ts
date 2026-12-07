import { Router } from "express";
import { DeporteBusiness } from "../business/deporte-business.js";
import { DeporteController } from "../controllers/deporte-controller.js";
import { DeporteService } from "../services/deporte-service.js";

const deporteService = new DeporteService();
const deporteBusiness = new DeporteBusiness(deporteService);
const deporteController = new DeporteController(deporteBusiness);
const deportesRouter = Router();

deportesRouter.get("/", deporteController.obtenerTodos);
deportesRouter.get("/:id", deporteController.obtenerPorId);
deportesRouter.post("/", deporteController.crear);
deportesRouter.put("/:id", deporteController.actualizar);
deportesRouter.delete("/:id", deporteController.eliminar);

export default deportesRouter;
