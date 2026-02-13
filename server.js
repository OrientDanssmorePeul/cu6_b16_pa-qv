const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;
const mechanicRoutes = require("./routes/mechanic")
const vehicleRoutes = require("./routes/vehicle")
const serviceRoutes = require("./routes/service")

app.use(express.json());

// instruction: setup cors
app.use(cors())

// instruction: setup MongoDB Connection
mongoose.connect("mongodb://localhost:27017/pa-test")

// instruction: setup routes
app.use(mechanicRoutes)
app.use(vehicleRoutes)
app.use(serviceRoutes)

app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
