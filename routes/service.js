/*
    instruction: This file defines the routes for managing service records.
    - `GET /services?vehicle=xxx`: Get all service records for a specific vehicle
    - `POST /services`: Create a new service record for a vehicle
*/

const express = require('express');
const serviceControllers = require("../controllers/service")
const router = express.Router();

router.get('/services', serviceControllers.getServicesByVehicle)

router.post('/services', serviceControllers.createService)

module.exports = router