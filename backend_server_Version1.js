const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Simple in-memory tours array
let tours = [
  { id: 1, name: 'Safari Adventure', price: 100, description: 'Explore wildlife.' },
  { id: 2, name: 'City Tour', price: 50, description: 'Discover the city.' },
];

// Get all tours
app.get('/api/tours', (req, res) => {
  res.json(tours);
});

// Book a tour
app.post('/api/book', (req, res) => {
  const { tourId, customer } = req.body;
  // Here you’d add booking logic
  res.json({ success: true, message: `Tour ${tourId} booked for ${customer}` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));