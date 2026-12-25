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
    },
    {
        equipmentId: "ROV-005",
        name: "TUNA ROV Unit #05",
        type: "ROV",
        status: "Operational",
        notes: "Ready for underwater inspection."
    },
    {
        equipmentId: "TTH-180",
        name: "Fiber Optic Tether 180m",
        type: "Tether",
        status: "Deployed",
        notes: "Currently connected to ROV Unit #05."
    },
    {
        equipmentId: "SON-103",
        name: "Side Scan Sonar Module",
        type: "Sonar",
        status: "Maintenance",
        notes: "Calibration required before next deployment."
    },
    {
        equipmentId: "BAT-203",
        name: "Li-Ion Battery Pack B3",
        type: "Battery",
        status: "Operational",
        notes: "Fully charged and ready for use."
    },
    {
        equipmentId: "SNS-310",
        name: "Pressure Depth Sensor",
        type: "Sensor",
        status: "Operational",
        notes: "Sensor readings verified successfully."
    },
    {
        equipmentId: "CAM-402",
        name: "Underwater Inspection Camera",
        type: "Camera",
        status: "Deployed",
        notes: "In use for seabed inspection."
    },
    {
        equipmentId: "PWR-101",
        name: "Power Distribution Unit",
        type: "Power Unit",
        status: "Offline",
        notes: "Power connector replacement required."
    },
    {
        equipmentId: "NAV-201",
        name: "Acoustic Navigation Beacon",
        type: "Navigation",
        status: "Operational",
        notes: "Navigation system test completed."
    },
    {
        equipmentId: "CTL-105",
        name: "ROV Control Console",
        type: "Controller",
        status: "Deployed",
        notes: "Assigned to current offshore mission."
    }
];


async function seedDatabase(){
    try{
        await connectDB();

        await Equipment.deleteMany({});
        await Equipment.insertMany(equipmentData);

        console.log("Equipment data seeded successfully");
    }catch (error){
        console.error("Seeding failed:", error.message);
    }
    await mongoose.connection.close();
}

seedDatabase();