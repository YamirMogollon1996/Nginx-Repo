import express from "express"
import usersRouter from "./router/router.js"
const app = express();
const port = 3008;

app.use(express.json())
app.use(express.urlencoded({ extended: true }))   
app.use("/users", usersRouter);
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});