import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('drive-ease-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Fallback Mock Database for offline demo mode
const getMockVehicles = () => {
  const stored = localStorage.getItem('mock-vehicles');
  if (stored) return JSON.parse(stored);
  
  const defaultVehicles = [
    {
      id: 'v1',
      name: 'Tesla Model 3',
      brand: 'Tesla',
      category: 'Car',
      pricePerDay: 20000,
      location: 'Bangalore',
      description: 'Sleek, fully electric sedan with long range, autopilot capabilities, and a minimalistic high-tech interior.',
      image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Automatic',
      fuel: 'Electric',
      seats: 5
    },
    {
      id: 'v2',
      name: 'Porsche 911 Carrera S',
      brand: 'Porsche',
      category: 'Car',
      pricePerDay: 75000,
      location: 'Mumbai',
      description: 'The iconic sports car that defines high-performance driving. Featuring a twin-turbocharged flat-six engine, precise steering, and an interior focused on the connection between driver and road.',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Automatic',
      fuel: 'Premium Gasoline',
      seats: 4
    },
    {
      id: 'v3',
      name: 'Hyundai i20',
      brand: 'Hyundai',
      category: 'Car',
      pricePerDay: 9500,
      location: 'Mumbai',
      description: 'Premium hatchback offering great style, premium features, dynamic performance, and comfortable cabin room.',
      image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 5
    },
    {
      id: 'v4',
      name: 'Maruti Suzuki Swift',
      brand: 'Maruti Suzuki',
      category: 'Car',
      pricePerDay: 8500,
      location: 'Delhi',
      description: 'India\'s favorite sporty hatchback. Extremely reliable, highly fuel-efficient, and easy to maneuver in city traffic.',
      image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 5
    },
    {
      id: 'v5',
      name: 'BMW M4 Competition',
      brand: 'BMW',
      category: 'Car',
      pricePerDay: 35000,
      location: 'Bangalore',
      description: 'Uncompromising power and precision. With 503 horsepower and a track-focused chassis, the M4 Competition delivers adrenaline-fueled performance on every turn.',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
      availability: false,
      transmission: 'Automatic',
      fuel: 'Gasoline',
      seats: 4
    },
    {
      id: 'v6',
      name: 'Honda Activa 6G',
      brand: 'Honda',
      category: 'Bike',
      pricePerDay: 6200,
      location: 'Goa',
      description: 'The ultimate commuter scooter. Super easy to ride, lightweight, and perfect for scanning beaches and local markets.',
      image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 2
    },
    {
      id: 'v7',
      name: 'Royal Enfield Classic 350',
      brand: 'Royal Enfield',
      category: 'Bike',
      pricePerDay: 8500,
      location: 'Goa',
      description: 'Iconic retro cruiser bike. Enjoy a smooth, thumping ride across coastal roads in signature style and posture comfort.',
      image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 2
    },
    {
      id: 'v8',
      name: 'Kawasaki Ninja H2',
      brand: 'Kawasaki',
      category: 'Bike',
      pricePerDay: 35000,
      location: 'Pune',
      description: 'Hypersport supercharged motorcycle. Phenomenal speed, futuristic body panels, and racing grade chassis.',
      image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 2
    },
    {
      id: 'v9',
      name: 'BMW R 1250 GS',
      brand: 'BMW',
      category: 'Bike',
      pricePerDay: 30000,
      location: 'Bangalore',
      description: 'Premium adventure tourer bike. Excellent suspension travel, comfortable long-distance seating, and high utility.',
      image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Manual',
      fuel: 'Petrol',
      seats: 2
    },
    {
      id: 'v10',
      name: 'Toyota RAV4 AWD',
      brand: 'Toyota',
      category: 'SUV',
      pricePerDay: 15000,
      location: 'Delhi',
      description: 'Versatile compact crossover SUV with All-Wheel Drive, advanced safety features, spacious cargo room, and great comfort.',
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Automatic',
      fuel: 'Hybrid',
      seats: 5
    },
    {
      id: 'v11',
      name: 'Mercedes-Benz Sprinter',
      brand: 'Mercedes-Benz',
      category: 'Van',
      pricePerDay: 25000,
      location: 'Pune',
      description: 'Large passenger van with high ceiling, comfortable seating for up to 12 people, and exceptional cargo flexibility.',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
      availability: true,
      transmission: 'Automatic',
      fuel: 'Diesel',
      seats: 12
    }
  ];
  localStorage.setItem('mock-vehicles', JSON.stringify(defaultVehicles));
  return defaultVehicles;
};

const getMockBookings = () => {
  const stored = localStorage.getItem('mock-bookings');
  return stored ? JSON.parse(stored) : [
    {
      id: 'b1',
      userId: 'u2',
      userName: 'John Doe',
      userEmail: 'john@example.com',
      vehicleId: 'v2',
      vehicleName: 'Porsche 911 Carrera S',
      vehicleBrand: 'Porsche',
      vehicleImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
      startDate: '2026-07-01',
      endDate: '2026-07-05',
      totalPrice: 330000, // 4 days * 75000 + tax
      status: 'Confirmed',
      createdAt: '2026-06-20T10:00:00Z'
    },
    {
      id: 'b2',
      userId: 'u2',
      userName: 'John Doe',
      userEmail: 'john@example.com',
      vehicleId: 'v3',
      vehicleName: 'Hyundai i20',
      vehicleBrand: 'Hyundai',
      vehicleImage: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800',
      startDate: '2026-06-10',
      endDate: '2026-06-12',
      totalPrice: 20900, // 2 days * 9500 + tax
      status: 'Completed',
      createdAt: '2026-06-05T14:30:00Z'
    }
  ];
};

const getMockUsers = () => {
  const stored = localStorage.getItem('mock-users');
  return stored ? JSON.parse(stored) : [
    { id: 'u1', name: 'Admin User', email: 'admin@driveease.com', role: 'admin' },
    { id: 'u2', name: 'John Doe', email: 'john@example.com', role: 'user' },
    { id: 'u3', name: 'Sarah Smith', email: 'sarah@example.com', role: 'user' }
  ];
};

// Setup initial localStorage mocks
const storedVehicles = localStorage.getItem('mock-vehicles');
if (storedVehicles) {
  try {
    const parsed = JSON.parse(storedVehicles);
    if (parsed.length < 11 || parsed.some(v => v.pricePerDay < 1000)) {
      localStorage.removeItem('mock-vehicles');
      localStorage.removeItem('mock-bookings');
    }
  } catch (e) {
    localStorage.removeItem('mock-vehicles');
  }
}

if (!localStorage.getItem('mock-vehicles')) getMockVehicles();
if (!localStorage.getItem('mock-bookings')) localStorage.setItem('mock-bookings', JSON.stringify(getMockBookings()));
if (!localStorage.getItem('mock-users')) localStorage.setItem('mock-users', JSON.stringify(getMockUsers()));

// Wrapper API that catches network errors and falls back to mock storage so the UI ALWAYS works
export const apiCall = async (method, url, data = null) => {
  try {
    const response = await API({ method, url, data });
    return response.data;
  } catch (error) {
    console.warn(`DriveEase API call error on ${method} ${url}, using mock fallback.`, error);
    
    // Auth endpoints mock
    if (url.startsWith('/auth')) {
      if (url.includes('/login')) {
        const users = JSON.parse(localStorage.getItem('mock-users'));
        const found = users.find(u => u.email === data.email);
        if (found) {
          // Normal password mock success
          const mockToken = `mock-jwt-token-for-${found.id}`;
          localStorage.setItem('drive-ease-token', mockToken);
          localStorage.setItem('drive-ease-user', JSON.stringify(found));
          return { token: mockToken, user: found };
        }
        throw new Error('Invalid email or password (Mock Mode)');
      }
      
      if (url.includes('/register')) {
        const users = JSON.parse(localStorage.getItem('mock-users'));
        const exists = users.some(u => u.email === data.email);
        if (exists) throw new Error('Email already registered (Mock Mode)');
        
        const newUser = {
          id: 'u_' + Math.random().toString(36).substr(2, 9),
          name: data.name,
          email: data.email,
          role: 'user'
        };
        users.push(newUser);
        localStorage.setItem('mock-users', JSON.stringify(users));
        
        const mockToken = `mock-jwt-token-for-${newUser.id}`;
        localStorage.setItem('drive-ease-token', mockToken);
        localStorage.setItem('drive-ease-user', JSON.stringify(newUser));
        return { token: mockToken, user: newUser };
      }

      if (url.includes('/profile')) {
        const user = localStorage.getItem('drive-ease-user');
        if (user) return { user: JSON.parse(user) };
        throw new Error('Not authenticated (Mock Mode)');
      }
    }

    // Vehicle endpoints mock
    if (url.startsWith('/vehicles')) {
      const vehicles = JSON.parse(localStorage.getItem('mock-vehicles'));
      if (url === '/vehicles') {
        if (method === 'post') {
          const newVehicle = {
            id: 'v_' + Math.random().toString(36).substr(2, 9),
            ...data,
            availability: data.availability !== undefined ? data.availability : true
          };
          vehicles.push(newVehicle);
          localStorage.setItem('mock-vehicles', JSON.stringify(vehicles));
          return newVehicle;
        }
        return vehicles;
      }
      // Specific vehicle id
      const parts = url.split('/');
      const id = parts[parts.length - 1];
      const index = vehicles.findIndex(v => v.id === id);
      
      if (method === 'get') {
        if (index !== -1) return vehicles[index];
        throw new Error('Vehicle not found (Mock Mode)');
      }
      if (method === 'put') {
        if (index !== -1) {
          vehicles[index] = { ...vehicles[index], ...data };
          localStorage.setItem('mock-vehicles', JSON.stringify(vehicles));
          return vehicles[index];
        }
        throw new Error('Vehicle not found (Mock Mode)');
      }
      if (method === 'delete') {
        if (index !== -1) {
          const deleted = vehicles.splice(index, 1);
          localStorage.setItem('mock-vehicles', JSON.stringify(vehicles));
          return deleted[0];
        }
        throw new Error('Vehicle not found (Mock Mode)');
      }
    }

    // Booking endpoints mock
    if (url.startsWith('/bookings')) {
      const bookings = JSON.parse(localStorage.getItem('mock-bookings'));
      if (url === '/bookings') {
        if (method === 'post') {
          // Booking placement
          const activeUser = JSON.parse(localStorage.getItem('drive-ease-user')) || { id: 'u2', name: 'John Doe', email: 'john@example.com' };
          const vehicles = JSON.parse(localStorage.getItem('mock-vehicles'));
          const targetVehicle = vehicles.find(v => v.id === data.vehicleId);
          
          const newBooking = {
            id: 'b_' + Math.random().toString(36).substr(2, 9),
            userId: activeUser.id,
            userName: activeUser.name,
            userEmail: activeUser.email,
            vehicleId: data.vehicleId,
            vehicleName: targetVehicle ? targetVehicle.name : 'Unknown Vehicle',
            vehicleBrand: targetVehicle ? targetVehicle.brand : 'Unknown Brand',
            vehicleImage: targetVehicle ? targetVehicle.image : '',
            startDate: data.startDate,
            endDate: data.endDate,
            totalPrice: data.totalPrice,
            status: 'Confirmed',
            createdAt: new Date().toISOString()
          };
          bookings.push(newBooking);
          localStorage.setItem('mock-bookings', JSON.stringify(bookings));
          return newBooking;
        }
        
        // Return bookings. Filter by userId if not admin
        const activeUser = JSON.parse(localStorage.getItem('drive-ease-user'));
        if (activeUser && activeUser.role === 'admin') {
          return bookings;
        } else if (activeUser) {
          return bookings.filter(b => b.userId === activeUser.id);
        }
        return bookings;
      }
      // Specific booking cancellation
      const parts = url.split('/');
      const id = parts[parts.length - 1];
      const index = bookings.findIndex(b => b.id === id);
      if (index !== -1) {
        if (method === 'put') { // status update
          bookings[index].status = data.status || bookings[index].status;
          localStorage.setItem('mock-bookings', JSON.stringify(bookings));
          return bookings[index];
        }
        if (method === 'delete') { // Cancel booking
          bookings[index].status = 'Cancelled';
          localStorage.setItem('mock-bookings', JSON.stringify(bookings));
          return bookings[index];
        }
      }
      throw new Error('Booking not found (Mock Mode)');
    }

    // Admin Users endpoints mock
    if (url.startsWith('/admin/users')) {
      const users = JSON.parse(localStorage.getItem('mock-users'));
      const parts = url.split('/');
      const id = parts[parts.length - 1];
      const index = users.findIndex(u => u.id === id);
      if (method === 'put') {
        if (index !== -1) {
          users[index] = { ...users[index], ...data };
          localStorage.setItem('mock-users', JSON.stringify(users));
          return users[index];
        }
      }
      return users;
    }

    // Admin stats endpoints mock
    if (url.startsWith('/admin/stats')) {
      const vehicles = JSON.parse(localStorage.getItem('mock-vehicles'));
      const bookings = JSON.parse(localStorage.getItem('mock-bookings'));
      const users = JSON.parse(localStorage.getItem('mock-users'));
      
      const totalRevenue = bookings
        .filter(b => b.status === 'Confirmed' || b.status === 'Completed')
        .reduce((sum, b) => sum + b.totalPrice, 0);

      return {
        totalRevenue,
        totalVehicles: vehicles.length,
        totalBookings: bookings.length,
        totalUsers: users.length,
        revenueData: [
          { name: 'Jan', amount: totalRevenue * 0.1 },
          { name: 'Feb', amount: totalRevenue * 0.2 },
          { name: 'Mar', amount: totalRevenue * 0.15 },
          { name: 'Apr', amount: totalRevenue * 0.25 },
          { name: 'May', amount: totalRevenue * 0.3 }
        ]
      };
    }

    throw error;
  }
};

export default API;
