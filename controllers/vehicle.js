/*
    Instruction: setup the vehicle controller with the following functions:
    - getVehicles - Retrieve all vehicles (use `populate()` to get mechanic details)
    - getVehicle - Retrieve a specific vehicle (use `populate()` to get mechanic details)
    - AddNewVehicle - Add a new vehicle
    - updateVehicle - Update a vehicle
    - deleteVehicle - Delete a vehicle
*/

const Vehicle = require("../models/vehicle")

exports.getVehicles = async (req, res) => {
    try {
        const { 
            sortBy = "appointmentDate", 
            sort = "asc", 
            page = 1, 
            limit = 10, 
            type 
        } = req.query
        const vehicle = await Vehicle.find().populate("mechanic")
        let filter = [...vehicle]
        const start = (page - 1) * limit;
        const end = start + Number(limit);
        if(type){
            filter = filter.filter((v) => v.type === type);
        }
        
        if(sortBy === "plateNumber"){
            if(sort === "asc"){
                filter = filter.sort((a, b) => a.plateNumber.localeCompare(b.plateNumber)) 
            }else{
                filter = filter.sort((a, b) => b.plateNumber.localeCompare(a.plateNumber)) 
            }
        }else{
            if(sort === "asc"){
                console.log(filter[0].appointmentDate.toLocaleDateString())
                filter = filter.sort((a, b) => a.appointmentDate.toLocaleDateString().localeCompare( b.appointmentDate.toLocaleDateString()))
            }else{
                filter = filter.sort((a, b) => b.appointmentDate.toLocaleDateString().localeCompare( a.appointmentDate.toLocaleDateString()))
            }
        }


        const paginatedResults = filter.slice(start, end);
        res.status(200).json({
            total: filter.length,
            page: Number(page),
            limit: Number(limit),
            data: paginatedResults,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
}

exports.getVehicle = async (req, res) => {
    const { id } = req.params
    try {
        const vehicle = await Vehicle.findById(id).populate("mechanic");
        res.status(200).json(vehicle);
    } catch (err) {
        console.error(err);
        res.status(500).json(err);
    }
}

exports.AddNewVehicle = async (req, res) => {
    try {
        const newVehicle = await new Vehicle(req.body)
        await newVehicle.save()
        if(newVehicle) res.status(200).json(newVehicle)
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}

exports.updateVehicle = async (req, res) => {
    const { id } = req.params
    try {
        const vehicle = await Vehicle.findByIdAndUpdate(id, req.body, { new: true });
        if(vehicle) res.status(200).json({ message: "Successfully updated" , updated: vehicle});
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}

exports.deleteVehicle = async (req, res) => {
    const { id } = req.params
    try {
        const vehicle = await Vehicle.findByIdAndDelete(id);
        if(vehicle) res.status(200).json({ message: "Successfully deleted" , deleted: vehicle});
    } catch (error) {
        console.error(error);
        res.status(500).json(error);
    }
}
