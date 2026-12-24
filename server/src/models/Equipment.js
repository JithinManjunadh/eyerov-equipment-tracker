const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema({
    equipmentId: {
        type:String,
        required:true,
        unique:true
    },
    name:{
        type:String,
        required:true,
    },
    type:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["Operational", "Deployed", "Maintenance", "Offline"],
        default:"Operational"
    },
    notes:{
        type:String,
        default:""
    }
},{timestamps:true});

const Equipment = mongoose.model("Equipment",equipmentSchema);

module.exports = Equipment;