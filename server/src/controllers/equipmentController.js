const Equipment = require("../models/Equipment");

// Get all equipment
const getEquipment = async(req, res) => {
    try{
        const equipment = await Equipment.find();
        res.status(200).json(equipment);
    }catch(error){
        res.status(500).json({message:error.message});
    }
};

//Add equipment
const addEquipment = async(req,res)=> {
    try{
        const equipment = await Equipment.create(req.body);

        const io = req.app.get("io");
        io.emit("equipmentAdded",equipment);

        res.status(201).json(equipment);
    }catch(error){
        if(error.code === 11000){
            return res.status(400).json({
                message: "Equipment ID already exists. Please use a different ID."
            });
        }

        res.status(400).json({message:error.message});
    }
}

//Update equipment
const updateEquipment = async(req,res)=> {
    try{
        const equipment = await Equipment.findByIdAndUpdate(
            req.params.id,req.body,
            {new:true,runValidators:true}
        );

        if(!equipment) {
            return res.status(404).json({message: "Equipment not found"});
        }

        const io = req.app.get("io");
        io.emit("equipmentUpdated",equipment);

        res.status(200).json(equipment);
    }catch(error){
        res.status(400).json({message:error.message});
    }
};

//Delete equipment
const deleteEquipment = async(req,res) =>{
    try{
        const equipment = await Equipment.findByIdAndDelete(req.params.id);

        if(!equipment){
            return res.status(404).json({message:"Equipment not found"});
        }
 
        const io = req.app.get("io");
        io.emit("equipmentDeleted",equipment._id);

        res.status(200).json({message:"Equipment deleted successfully"});
    }catch(error){
        res.status(400).json({message:error.message});
    }

}

module.exports = {
    getEquipment,
    addEquipment,
    updateEquipment,
    deleteEquipment
}