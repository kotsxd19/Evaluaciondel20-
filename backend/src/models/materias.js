/*
    campos:
    subjectName,
    teacherid,
    idAvaible
*/

import mongoose, { Schema, model } from "mongoose";

const materiasSchema = new Schema({
    subjectName:{
        type: String
    },
    teacherid:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Profesor"
    },
    idAvaible:{
        type: Boolean
    }
})

export default model("Materias", materiasSchema)