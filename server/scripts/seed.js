const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');

// Load environment variables
dotenv.config();

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/driveease');
    console.log('MongoDB Connected for Seeding...');

    // Clear existing data
    await User.deleteMany();
    await Vehicle.deleteMany();
    await Booking.deleteMany();
    console.log('Existing collections cleared.');

    // Seed Users (Pre-save hook will hash passwords)
    const adminUser = await User.create({
      name: 'DriveEase Admin',
      email: 'admin@driveease.com',
      password: 'admin123',
      role: 'admin',
    });

    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@driveease.com',
      password: 'user123',
      role: 'user',
    });

    console.log('Users seeded successfully.');

    // Seed Vehicles
    const vehiclesData = [
      {
        name: 'Tesla Model 3',
        brand: 'Tesla',
        model: '2023',
        category: 'Car',
        pricePerDay: 20000,
        location: 'Bangalore',
        description: 'Sleek, fully electric sedan with long range, autopilot capabilities, and a minimalistic high-tech interior.',
        image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Porsche 911 Carrera S',
        brand: 'Porsche',
        model: '2022',
        category: 'Car',
        pricePerDay: 75000,
        location: 'Mumbai',
        description: 'The iconic sports car that defines high-performance driving. Featuring a twin-turbocharged flat-six engine, precise steering, and an interior focused on the connection between driver and road.',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Hyundai i20',
        brand: 'Hyundai',
        model: '2023',
        category: 'Car',
        pricePerDay: 9500,
        location: 'Mumbai',
        description: 'Premium hatchback offering great style, premium features, dynamic performance, and comfortable cabin room.',
        image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Maruti Suzuki Swift',
        brand: 'Maruti Suzuki',
        model: '2022',
        category: 'Car',
        pricePerDay: 8500,
        location: 'Delhi',
        description: 'India\'s favorite sporty hatchback. Extremely reliable, highly fuel-efficient, and easy to maneuver in city traffic.',
        image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'BMW M4 Competition',
        brand: 'BMW',
        model: '2023',
        category: 'Car',
        pricePerDay: 35000,
        location: 'Bangalore',
        description: 'Uncompromising power and precision. With 503 horsepower and a track-focused chassis, the M4 Competition delivers adrenaline-fueled performance on every turn.',
        image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Honda Activa 6G',
        brand: 'Honda',
        model: '2022',
        category: 'Bike',
        pricePerDay: 6200,
        location: 'Goa',
        description: 'The ultimate commuter scooter. Super easy to ride, lightweight, and perfect for scanning beaches and local markets.',
        image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Royal Enfield Classic 350',
        brand: 'Royal Enfield',
        model: '2021',
        category: 'Bike',
        pricePerDay: 8500,
        location: 'Goa',
        description: 'Iconic retro cruiser bike. Enjoy a thumping, retro ride across scenic highways and coast lines.',
        image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Kawasaki Ninja H2',
        brand: 'Kawasaki',
        model: '2022',
        category: 'Bike',
        pricePerDay: 35000,
        location: 'Pune',
        description: 'Hypersport supercharged motorcycle. Phenomenal speed, futuristic body panels, and racing grade chassis.',
        image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'BMW R 1250 GS',
        brand: 'BMW',
        model: '2023',
        category: 'Bike',
        pricePerDay: 30000,
        location: 'Bangalore',
        description: 'Premium adventure tourer bike. Excellent suspension travel, comfortable long-distance seating, and high utility.',
        image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Toyota RAV4 AWD',
        brand: 'Toyota',
        model: '2023',
        category: 'SUV',
        pricePerDay: 15000,
        location: 'Delhi',
        description: 'Versatile compact crossover SUV with All-Wheel Drive, advanced safety features, spacious cargo room, and great comfort.',
        image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
      {
        name: 'Mercedes-Benz Sprinter',
        brand: 'Mercedes-Benz',
        model: '2022',
        category: 'Van',
        pricePerDay: 25000,
        location: 'Pune',
        description: 'Large passenger van with high ceiling, comfortable seating for up to 12 people, and exceptional cargo flexibility.',
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=605',
        available: true,
      },
    ];

    await Vehicle.insertMany(vehiclesData);
    console.log('Vehicles seeded successfully.');

    console.log('Database Seeding Completed!');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
