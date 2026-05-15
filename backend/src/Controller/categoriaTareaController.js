const categoriaTareasController = {}

import categoriaTarea from "../models/categoriaTarea.js"

//GET
categoriaTareasController.getCategoriaTarea = async (req, res) => {
    const CategoriaTarea = await categoriaTarea.find();
    res.json(CategoriaTarea)
}

categoriaTareasController.postCategoriaTarea = async (req, res) => {
    const {
    CategoryName,
    description,
    color,
    isActive
    } = req.body
    const newcategoriaTarea = new categoriaTarea({
    CategoryName,
    description,
    color,
    isActive
    });
    await newcategoriaTarea.save();
    res.json({message: "Categoria Tarea guardadas"})
}


//DELETE
categoriaTareasController.deleteCategoriaTarea = async (req, res) => {
    await categoriaTarea.findByIdAndDelete(req.params.id)
    res.json({message: "Categoria Tarea eliminado"})
}


//UPDATE
categoriaTareasController.updateCategoriaTarea = async (req, res) => {
    const {
    CategoryName,
    description,
    color,
    isActive
    } = req.body
    await categoriaTarea.findByIdAndUpdate(req.params.id,{
    CategoryName,
    description,
    color,
    isActive
    },{new: true})

    res.json ({message: "Categoria Tarea actualizado"})
}

export default categoriaTareasController;