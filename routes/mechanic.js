/*
    instruction: setup the routes for the mechanic entity according to the following requirements:
    - `GET /mechanics`: List all mechanics
    - `GET /mechanics/:id`: Get a specific mechanic by its id
    - `POST /mechanics`: Add a new mechanic
    - `PUT /mechanics/:id`: Update a mechanic
    - `DELETE /mechanics/:id`: Delete a mechanic
*/

const express = require('express');
const mechanicControllers = require("../controllers/mechanic")
const router = express.Router();

router.get('/mechanics', mechanicControllers.getMechanics);

router.get('/mechanics/:id', mechanicControllers.getMechanic);

router.post('/mechanics', mechanicControllers.AddNewMechanic);

router.put('/mechanics/:id', mechanicControllers.updateMechanic)

router.delete('/mechanics/:id', mechanicControllers.deleteMechanic)

module.exports = router;