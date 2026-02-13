/*
    instruction: setup the vehicle schema according to the following requirements:
    - plateNumber: (String, required)
    - mechanic: (ObjectId, ref: 'Mechanic', required)
    - appointmentDate: (Date, required)
    - model: (String, required)
    - type: (String)
    - issue: (String)
*/

const mongoose = require('mongoose')
const { Schema, model } = mongoose

const VehicleSchema = new Schema({
  plateNumber: {
    type: String,
    required: true
  },
  mechanic: {
    type: Schema.Types.ObjectId,
    ref: "Mechanic",
    required: true
  },
  appointmentDate: {
    type: Date,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  type: {
    type: String
  },
  issue: {
    type: String
  }
});

const Vehicle = model('Vehicle', VehicleSchema)
module.exports = Vehicle