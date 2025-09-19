const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Example data
let tours = [
  { id: 1, name: 'Safari Adventure', price: 100, description: 'Explore wildlife.' },
  { id: 2, name: 'City Tour', price: 50, description: 'Discover the city.' },
];

let vehicles = [
  { id: 1, type: 'Van', capacity: 12, status: 'available' },
  { id: 2, type: 'SUV', capacity: 6, status: 'available' },
];

let bookings = [];

// Get all tours
app.get('/api/tours', (req, res) => {
  res.json(tours);
});

// Get all vehicles
app.get('/api/vehicles', (req, res) => {
  res.json(vehicles);
});

// Book a tour
app.post('/api/book', (req, res) => {
  const { tourId, customer, vehicleId } = req.body;
  const tour = tours.find(t => t.id === tourId);
  const vehicle = vehicles.find(v => v.id === vehicleId && v.status === 'available');
  if (!tour || !vehicle) {
    return res.status(400).json({ success: false, message: 'Tour or vehicle not available' });
  }
  bookings.push({ tourId, customer, vehicleId, date: new Date() });
  vehicle.status = 'booked';
  res.json({ success: true, message: `Booked ${tour.name} with ${vehicle.type} for ${customer}` });
});

// Get bookings
app.get('/api/bookings', (req, res) => {
  res.json(bookings);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));