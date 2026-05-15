/*
    campos:
    title,
    description,
    dueDate,
    priority,
    status
*/

import { Schema, model } from "mongoose";

const TareaSchema = new Schema({
    title:{
        type: String
    },
    description:{
        type: String
    },
    dueDate:{
        type: Date
    },
    priority:{
        type: String
    },
    status:{
        type: Boolean
    }
})

export default model("Tareas", TareaSchema)