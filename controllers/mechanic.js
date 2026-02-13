/*
    instruction: setup the mechanic controller with the following functions:
    - getMechanics - Retrieve all mechanics
    - getMechanic - Retrieve a specific mechanic
    - AddNewMechanic - Add a new mechanic
    - updateMechanic - Update a mechanic
    - deleteMechanic - Delete a mechanic
*/

const Mechanic = require("../models/mechanic")

exports.getMechanics = async (req, res) => {
    try {
        const mechanic = await Mechanic.find()
        res.status(200).json(mechanic);
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
}

exports.getMechanic = async (req, res) => {
    const { id } = req.params
    try {
        const mechanic = await Mechanic.findById(id)
        res.status(200).json(mechanic);
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
}

exports.AddNewMechanic = async (req, res) => {
    try {
        const newMechanic = await new Mechanic(req.body)
        await newMechanic.save()
        if(newMechanic) res.status(200).json(newMechanic)
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}

exports.updateMechanic = async (req, res) => {
    const { id } = req.params
    try {
        const mechanic = await Mechanic.findByIdAndUpdate(id, req.body, { new: true });
        if(mechanic) res.status(200).json({ message: "Successfully updated" , updated: mechanic});
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}

exports.deleteMechanic = async (req, res) => {
    const { id } = req.params
    try {
        const mechanic = await Mechanic.findByIdAndDelete(id);
        if(mechanic) res.status(200).json({ message: "Successfully deleted" , deleted: mechanic});
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}
