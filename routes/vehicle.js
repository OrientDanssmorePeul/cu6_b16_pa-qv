/*
    instruction: setup the vehicle routes according to the following requirements:
    - `GET /vehicles`: List all vehicles with sorting, pagination and filtering
    - `GET /vehicles/:id`: Get a specific vehicle by its id
    - `POST /vehicles`: Add a new vehicle
    - `PUT /vehicles/:id`: Update a vehicle
    - `DELETE /vehicles/:id`: Delete a vehicle
*/

const express = require('express');
const vehicleControllers = require("../controllers/vehicle")
const router = express.Router();

router.get('/vehicles', vehicleControllers.getVehicles);

router.get('/vehicles/:id', vehicleControllers.getVehicle);

router.post('/vehicles', vehicleControllers.AddNewVehicle);

router.put('/vehicles/:id', vehicleControllers.updateVehicle)

router.delete('/vehicles/:id', vehicleControllers.deleteVehicle)

module.exports = router;