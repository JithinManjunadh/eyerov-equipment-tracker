const express = require('express');
const cors = require('cors');
require("dotenv").config();
const connectDB = require("./config/db");
const equipmentRoutes = require("./routes/equipmentRoutes");


const app = express();
app.use(cors({
    origin: "http://localhost:5173"
}));

const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/equipment", equipmentRoutes);


async function startServer(){
    await connectDB();

    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();


