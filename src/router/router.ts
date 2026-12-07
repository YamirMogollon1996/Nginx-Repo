import { Router } from "express";
import type { Request, Response } from "express";
import { authMiddleware } from "../middleware/auth.js";
import { UsersController } from "../routes/users.js";
const usersController = new UsersController();
const usersRouter = Router();  
usersRouter.use(authMiddleware);
usersRouter.get('/' , (req:Request ,  res:Response)=>{
  return res.send({msg:'dentro de la Api'})
})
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
usersRouter.delete ('/delete',   ( req: Request, res:Response) =>{

          try {
              let datos =   usersController.DeleteZone()  
              return datos
          } catch (err) {
              if ( err  instanceof Error)  {
                    return err.message
              }
              return  'Error de datos'
           } finally {
              console.log('pasar de todas manneas')

          }
}  )
export default usersRouter;
