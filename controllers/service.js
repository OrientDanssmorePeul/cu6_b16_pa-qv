/*
    instruction: setup the controller functions to handle service records
    - getServicesByVehicle - Retrieve all service records for a specific vehicle (use `populate()` to get vehicle details)
    - createService - Create a new service record for a vehicle (ensure no duplicate service records for the same email and vehicle)
*/
const Service = require("../models/service")

exports.getServicesByVehicle = async (req, res) => {
    const { vehicle } = req.query
    try {
        const service = await Service.find({vehicle: vehicle}).populate("vehicle")
        res.status(200).json(service);
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}

exports.createService = async (req, res) => {
    const { email, vehicle } = req.body
    try {
        const existOrNot = await Service.find({ email: email, vehicle: vehicle})
        if(existOrNot && existOrNot.length !== 0){
            res.status(401).json({message: "Duplicate Detected!!", conflict: existOrNot})
            return
        }else{
            const newService = await new Service(req.body)
            await newService.save()
            if(newService) res.status(201).json(newService)            
        }
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}