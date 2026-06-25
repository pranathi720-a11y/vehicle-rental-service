const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');

// @desc    Get dashboard stats and recent bookings
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    // 1. Calculate Total Revenue (excluding cancelled bookings)
    const revenueResult = await Booking.aggregate([
      { $match: { bookingStatus: { $ne: 'cancelled' } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);
    const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

    // 2. Count Total Users
    const totalUsers = await User.countDocuments({});

    // 3. Count Total Vehicles
    const totalVehicles = await Vehicle.countDocuments({});

    // 4. Count Total Bookings
    const totalBookings = await Booking.countDocuments({});

    // 5. Get Recent Bookings (Limit 5)
    const recentBookings = await Booking.find({})
      .populate('userId', 'name email')
      .populate('vehicleId', 'name brand model pricePerDay category')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalRevenue,
        totalUsers,
        totalVehicles,
        totalBookings,
      },
      recentBookings,
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getDashboardStats,
};
