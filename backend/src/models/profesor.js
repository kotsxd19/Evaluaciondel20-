/*
    campos:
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
*/

import { Schema, model } from "mongoose";

const ProfeSchema = new Schema({
    name:{
        type: String
    },
    lastName:{
        type: String
    },
    email:{
        type: String
    },
    password:{
        type: String
    },
    phone:{
        type: String
    },
    isActive:{
        type: Boolean
    },
    isVerified:{
        type: Boolean
    },
    loginAttempts:{
        type: Number
    },
    timeOut:{
        type: Date
    }
})

export default model("Profes", ProfeSchema)