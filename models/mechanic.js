/*
    instruction: setup the mechanic schema according to the following requirements:
    - name: (String, required)
    - specialization: (String) - Area of expertise (e.g., engine, transmission, electrical)
    - contact: (String) - Contact information for the mechanic
*/

const mongoose = require('mongoose')
const { Schema, model } = mongoose

const MechanicSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  specialization: String,
  contact: String
});

const Mechanic = model('Mechanic', MechanicSchema)
module.exports = Mechanic
