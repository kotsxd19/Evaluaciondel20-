const materiasController = {}

import materias from "../models/materias.js"

//GET
materiasController.getMateria = async (req, res) => {
    const Materia = await materias.find();
    res.json(Materia)
}

materiasController.postMateria = async (req, res) => {
    const {
    subjectName,
    teacherid,
    idAvaible
    } = req.body
    const newMateria = new materias({
    subjectName,
    teacherid,
    idAvaible
    });
    await newMateria.save();
    res.json({message: "Materia guardadas"})
}


//DELETE
materiasController.deleteMateria = async (req, res) => {
    await materias.findByIdAndDelete(req.params.id)
    res.json({message: "Materia eliminado"})
}


//UPDATE
materiasController.updateMateria= async (req, res) => {
    const {
    subjectName,
    teacherid,
    idAvaible
    } = req.body
    await materias.findByIdAndUpdate(req.params.id,{
    subjectName,
    teacherid,
    idAvaible
    },{new: true})

    res.json ({message: "Materia actualizado"})
}

export default materiasController;