/*
    campos:
    CategoryName,
    description,
    color,
    isActive
*/

import { Schema, model } from "mongoose";

const CategoriaTareaSchema = new Schema({
    CategoryName:{
        type: String
    },
    description:{
        type: String
    },
    color:{
        type: String
    },
    isActive:{
        type: Boolean
    }
})

export default model("CategoriaTarea", CategoriaTareaSchema)