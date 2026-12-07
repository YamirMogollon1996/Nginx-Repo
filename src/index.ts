import express from "express"
import usersRouter from "./router/router.js"
import deportesRouter from "./routes/deportes.js"  

const app = express();
const port = 3008;  


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/users", usersRouter);     
app.use("/deportes", deportesRouter);

app.listen(port, () => {
        console.log('Escuchando en el puerto' + port)
})
