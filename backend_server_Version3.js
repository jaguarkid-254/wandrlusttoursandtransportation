const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/wandrlust', { useNewUrlParser: true, useUnifiedTopology: true });

const tourSchema = new mongoose.Schema({
  name: String,
  location: String,
  description: String,
  price: Number,
  featured: Boolean
});
const vehicleSchema = new mongoose.Schema({
  type: String,
  capacity: Number,
  status: String,
  plate: String
});
const bookingSchema = new mongoose.Schema({
  customer: String,
  tour: { type: mongoose.Schema.Types.ObjectId, ref: 'Tour' },
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle' },
  date: Date
});

const Tour = mongoose.model('Tour', tourSchema);
const Vehicle = mongoose.model('Vehicle', vehicleSchema);
const Booking = mongoose.model('Booking', bookingSchema);

// Get all tours
app.get('/api/tours', async (req, res) => {
  res.json(await Tour.find());
});

// Get all vehicles
app.get('/api/vehicles', async (req, res) => {
  res.json(await Vehicle.find());
});

// Book a tour
app.post('/api/book', async (req, res) => {
  const { customer, tourId, vehicleId } = req.body;
  const vehicle = await Vehicle.findById(vehicleId);
  if (vehicle.status !== 'available') return res.status(400).json({ message: 'Vehicle not available' });
  vehicle.status = 'booked';
  await vehicle.save();

  const booking = new Booking({ customer, tour: tourId, vehicle: vehicleId, date: new Date() });
  await booking.save();
  res.json({ success: true, message: 'Booking successful' });
});

// Seed tours and vehicles (Kenya parks, zoo, ocean)
app.post('/api/seed', async (req, res) => {
  await Tour.deleteMany();
  await Vehicle.deleteMany();
  await Booking.deleteMany();
  await Tour.create([
    { name: 'Nairobi National Park', location: 'Nairobi', description: 'Wildlife park near city.', price: 1500, featured: true },
    { name: 'Mombasa Marine Park', location: 'Mombasa', description: 'Ocean adventure.', price: 1800, featured: true },
    { name: 'Haller Park', location: 'Mombasa', description: 'Zoo and nature trails.', price: 1000, featured: false }
  ]);
  await Vehicle.create([
    { type: 'Safari Van', capacity: 8, status: 'available', plate: 'KAA 123A' },
    { type: 'Tour Bus', capacity: 30, status: 'available', plate: 'KBB 456B' },
    { type: 'SUV', capacity: 5, status: 'available', plate: 'KCC 789C' }
  ]);
  res.json({ message: 'Seeded!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));