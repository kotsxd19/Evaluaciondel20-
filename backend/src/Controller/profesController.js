const profesorController = {}

import profesor from "../models/profesor.js"

//GET
profesorController.getProfesor = async (req, res) => {
    const Profesor = await profesor.find();
    res.json(Profesor)
}


//DELETE
profesorController.deleteProfesor = async (req, res) => {
    await profesor.findByIdAndDelete(req.params.id)
    res.json({message: "Profesor eliminado"})
}


//UPDATE
profesorController.updateProfesor = async (req, res) => {
    const {
    name,
    lastName,
    email,
    password,
    phone,
    speciality,
    isActive,
    isVerified,
    loginAttempts,
    timeOut 
    } = req.body
    await profesor.findByIdAndUpdate(req.params.id,{
    name,
    lastName,
    email,
    password,
    phone,
    speciality,
    isActive,
    isVerified,
    loginAttempts,
    timeOut 
    },{new: true})

    res.json ({message: "Profesor actualizado"})
}

export default profesorController;