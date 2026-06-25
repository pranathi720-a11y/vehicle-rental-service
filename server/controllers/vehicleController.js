const Vehicle = require('../models/Vehicle');

// @desc    Get all vehicles (with filters)
// @route   GET /api/vehicles
// @access  Public
const getVehicles = async (req, res) => {
  try {
    const { location, category, search, minPrice, maxPrice, available } = req.query;
    let query = {};

    // Filter by location (case-insensitive regex search)
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Filter by category (Car, Bike, SUV, Van)
    if (category) {
      query.category = category;
    }

    // Filter by availability (if specified)
    if (available !== undefined) {
      query.available = available === 'true';
    }

    // Free text search on name, brand, or model
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
      ];
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) {
        query.pricePerDay.$gte = Number(minPrice);
      }
      if (maxPrice) {
        query.pricePerDay.$lte = Number(maxPrice);
      }
    }

    const vehicles = await Vehicle.find(query);
    res.json(vehicles);
  } catch (error) {
    console.error('Get vehicles error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get vehicle by ID
// @route   GET /api/vehicles/:id
// @access  Public
const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      res.json(vehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    console.error('Get vehicle by ID error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a vehicle
// @route   POST /api/vehicles
// @access  Private/Admin
const createVehicle = async (req, res) => {
  try {
    const { name, brand, model, category, pricePerDay, location, description, image, available } = req.body;

    if (!name || !brand || !model || !category || !pricePerDay || !location || !description) {
      return res.status(400).json({ message: 'Please add all required fields' });
    }

    const vehicle = new Vehicle({
      name,
      brand,
      model,
      category,
      pricePerDay,
      location,
      description,
      image: image || '',
      available: available !== undefined ? available : true,
    });

    const createdVehicle = await vehicle.save();
    res.status(201).json(createdVehicle);
  } catch (error) {
    console.error('Create vehicle error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a vehicle
// @route   PUT /api/vehicles/:id
// @access  Private/Admin
const updateVehicle = async (req, res) => {
  try {
    const { name, brand, model, category, pricePerDay, location, description, image, available } = req.body;

    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      vehicle.name = name || vehicle.name;
      vehicle.brand = brand || vehicle.brand;
      vehicle.model = model || vehicle.model;
      vehicle.category = category || vehicle.category;
      vehicle.pricePerDay = pricePerDay !== undefined ? pricePerDay : vehicle.pricePerDay;
      vehicle.location = location || vehicle.location;
      vehicle.description = description || vehicle.description;
      vehicle.image = image !== undefined ? image : vehicle.image;
      vehicle.available = available !== undefined ? available : vehicle.available;

      const updatedVehicle = await vehicle.save();
      res.json(updatedVehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    console.error('Update vehicle error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private/Admin
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      await Vehicle.deleteOne({ _id: vehicle._id });
      res.json({ message: 'Vehicle removed successfully' });
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    console.error('Delete vehicle error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
};
