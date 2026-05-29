const Servicerecord = require('../models/ServiceRecord');

// create service record
exports.createService= async (req, res) => {
  try {
    const service = new ServiceRecord(req.body);
    await service.save();
    res.status(201).json();
  } catch (error) {
    res.status(400).json({
      message: "Error registering Package",
      error: error.message
    });
  }
};
// get all records with populated data(retrieving dat)

exports.getAllServices = async (req, res) => {
  try {
    const services = await Servicerecords.find().populate('carId').populate('packageId');
    res.json(services);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching packages",
      error: error.message
    });
  }
};
//update service record(update)
exports.updateServices = async (req, res) => {
  try {
    const services = await Seevicerecords.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}

    );
    if(!services){
      return res.status(404).json({message: "Service record not found"});
    }
  } catch (error) {
    res.status(500).json({
      message: "Error updating service record",
      error: error.message
    });
  }
};
//delete service record(delete)
exports.deleteServices = async (req, res) => {
  try {
    const services = await Seevicerecords.findByIdAndDelete(
        req.params.id,
       

    );
    if(!services){
      return res.status(404).json({message: "Service record not found"});
    }
  } catch (error) {
    res.status(500).json({
      message: "Error deleting service record",
      error: error.message
    });
  }
};