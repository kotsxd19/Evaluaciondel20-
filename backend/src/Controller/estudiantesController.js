const estudianteController = {}

import estudiante from "../models/estudiantes.js"

//GET
estudianteController.getEstudiante = async (req, res) => {
    const Estudiante = await estudiante.find();
    res.json(Estudiante)
}


//DELETE
estudianteController.deleteEstudiante = async (req, res) => {
    await estudiante.findByIdAndDelete(req.params.id)
    res.json({message: "Estudiante eliminado"})
}


//UPDATE
estudianteController.updateEstudiante = async (req, res) => {
    const {
    name,
    lastName,
    email,
    password,
    birthdate,
    phone,
    grade,
    isVerified,
    loginAttempts,
    timeOut
    } = req.body
    await estudiante.findByIdAndUpdate(req.params.id,{
    name,
    lastName,
    email,
    password,
    birthdate,
    phone,
    grade,
    isVerified,
    loginAttempts,
    timeOut
    },{new: true})

    res.json ({message: "Estudiante actualizado"})
}

export default estudianteController;