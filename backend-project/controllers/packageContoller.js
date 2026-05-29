const Car = require('../models/Package');

// register car
exports.createPackage= async (req, res) => {
  try {
    const pkg = new Package(req.body);
    await pkg.save();
    res.status(201).json(car);
  } catch (error) {
    res.status(400).json({
      message: "Error registering Package",
      error: error.message
    });
  }
};
// get all cars
const Package = require('../models/Package');

// register car
exports.createPackage = async (req, res) => {
  try {
    const package = new Package (req.body);
    await package.save();
    res.status(201).json(car);
  } catch (error) {
    res.status(400).json({
      message: "Error registering Package",
      error: error.message
    });
  }
};

// get all cars
exports.getAllPackages = async (req, res) => {
  try {
    const pkg = await Package.find();
    res.status(200).json(cars);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching packages",
      error: error.message
    });
  }
};