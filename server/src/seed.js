const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = require("./config/db");
const Equipment = require("./models/Equipment");

const equipmentData = [
    {
        equipmentId: "ROV-004",
        name: "TUNA ROV Unit #04",
        type: "ROV",
        status: "Deployed",
        notes: "Active hull inspection at Kochi Port."
    },
    {
        equipmentId: "TTH-150",
        name: "Fiber Optic Tether 150m",
        type: "Tether",
        status: "Operational",
        notes: "Continuity test passed; spooled on reel A."
    },
    {
        equipmentId: "SON-102",
        name: "Multibeam Sonar Module",
        type: "Sonar",
        status: "Operational",
        notes: "Firmware v4.2 verified."
    },
    {
        equipmentId: "BAT-202",
        name: "Li-Ion Battery Pack B2",
        type: "Battery",
        status: "Maintenance",
        notes: "Cell balancing cycle in progress."
    },
    {
        equipmentId: "SNS-309",
        name: "DVL Velocity Sensor",
        type: "Sensor",
        status: "Deployed",
        notes: "Mounted on TUNA ROV Unit #04."
    },
    {
        equipmentId: "CAM-401",
        name: "HD Low-Light Camera Array",
        type: "Camera",
        status: "Offline",
        notes: "Awaiting replacement dome seal O-ring."
    }
];

async function seedDatabase() {
    try {
        await connectDB();

        await Equipment.deleteMany({});
        await Equipment.insertMany(equipmentData);

        console.log("Equipment data seeded successfully");
    } catch (error) {
        console.error("Seeding failed:", error.message);
    } finally {
        await mongoose.connection.close();
    }
}

seedDatabase();