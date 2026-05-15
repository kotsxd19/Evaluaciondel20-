import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"

//Los demas routers
//import ejemploRouter from './serc/routers/ejemplo'
import registrarEstudianteRouter from './src/routers/registrarEstudiantes.js'
import estudianteRouter from './src/routers/estudiante.js'
import tareaRouter from './src/routers/tareas.js'
import categoriaTareaRouter from './src/routers/categoriaTareas.js'
import registrarProfesorRouter from './src/routers/registraProfesor.js'
import ProfesorRouter from './src/routers/profesor.js'
import materiaRouter from './src/routers/materias.js'
import logoutRouter from './src/routers/logout.js'
import loginRouter from './src/routers/loginEstudiante.js'
import loginProfesorRouter from "./src/routers/loginProfesor.js"
import recuperarContraseñaEstudianteRouter from "./src/routers/RecuperarContraseñaEstudiante.js"
import recuperarContraseñaProfesorRouter from "./src/routers/RecuperarContraseñaProfesor.js"



const app = express()

app.use(cors({
    origin: ["http://localhost: 5173", "http://localhost:5174"],
    credentials: true
}))

app.use(cookieParser())

app.use(express.json())

//app.use("./api/ejemplo", ejemploRouter)
app.use("/api/registrerEstudiante", registrarEstudianteRouter)
app.use("/api/Estudiante", estudianteRouter)
app.use("/api/Tarea", tareaRouter)
app.use("/api/CategoriaTarea", categoriaTareaRouter)
app.use("/api/registrerProfesor", registrarProfesorRouter)
app.use("/api/Profesor", ProfesorRouter)
app.use("/api/Materia", materiaRouter)
app.use("/api/logout", logoutRouter)
app.use("/api/loginEstudiante", loginRouter)
app.use("/api/logiProfesor", loginProfesorRouter)
app.use("/api/NewContrasenaEstudiante", recuperarContraseñaEstudianteRouter)
app.use("/api/NewContrasenaProfesor", recuperarContraseñaProfesorRouter)


export default app;