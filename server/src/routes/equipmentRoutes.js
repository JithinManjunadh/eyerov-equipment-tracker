const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
    getEquipment,
    addEquipment,
    updateEquipment,
    deleteEquipment
} = require("../controllers/equipmentController");

router.use(authMiddleware);


router.get("/",getEquipment);
router.post("/",addEquipment);
router.put("/:id",updateEquipment);
router.delete("/:id",deleteEquipment);

module.exports = router;