const tareasController = {}

import tareas from "../models/Tareas.js"

//GET
tareasController.getTarea = async (req, res) => {
    const Tareas = await tareas.find();
    res.json(Tareas)
}

tareasController.postTarea = async (req, res) => {
    const {
    title,
    description,
    dueDate,
    priority,
    status
    } = req.body
    const newTarea = new tareas({
    title,
    description,
    dueDate,
    priority,
    status
    });
    await newTarea.save();
    res.json({message: "Tareas guardadas"})
}


//DELETE
tareasController.deleteTarea = async (req, res) => {
    await tareas.findByIdAndDelete(req.params.id)
    res.json({message: "Tareas eliminado"})
}


//UPDATE
tareasController.updateTarea= async (req, res) => {
    const {
    title,
    description,
    dueDate,
    priority,
    status
    } = req.body
    await tareas.findByIdAndUpdate(req.params.id,{
    title,
    description,
    dueDate,
    priority,
    status
    },{new: true})

    res.json ({message: "Tareas actualizado"})
}

export default tareasController;