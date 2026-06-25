const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a vehicle name'],
    },
    brand: {
      type: String,
      required: [true, 'Please add a brand'],
    },
    model: {
      type: String,
      required: [true, 'Please add a model'],
    },
    category: {
      type: String,
      required: [true, 'Please specify a category'],
      enum: ['Car', 'Bike', 'SUV', 'Van'],
    },
    pricePerDay: {
      type: Number,
      required: [true, 'Please add the price per day'],
    },
    location: {
      type: String,
      required: [true, 'Please add the vehicle location'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    image: {
      type: String,
      default: '',
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Vehicle', vehicleSchema);
