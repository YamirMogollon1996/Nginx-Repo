import { Router } from "express";
import type { Request, Response } from "express";
import { UsersController } from "../routes/users.js";

const usersController = new UsersController();
const usersRouter = Router();

usersRouter.get("/usuarios", (req: Request, res: Response) => {
  return res.send(usersController.getAll());
});   

usersRouter.post('/create' ,   ( req: Request, res : Response) =>{
      try {
          let datos =  usersController.CreateAdd ( req.body) 
          return datos
      } catch (err) {

        console.log(err)
      } finally {
            console.log('pasando aparte de todo')
      }

})
export default usersRouter;
